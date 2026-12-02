-- AshGTPS Server Monitor v1.0.0
-- Upload to GTPS Cloud Lua dashboard. Read-only aggregate metrics.
local VERSION = "1.0.0"
local startedAt = os.time()
local peak = 0

local function tryCall(fn, ...)
    if type(fn) ~= "function" then return false, "Invalid function" end
    if type(pcall) == "function" then return pcall(fn, ...) end
    return true, fn(...)
end

local function reply(status, body)
    return {status = status, body = body, headers = {
        ["Content-Type"] = "application/json",
        ["Cache-Control"] = "no-store"
    }}
end

local function countEntries(fn)
    local ok, entries = tryCall(fn)
    if not ok or type(entries) ~= "table" then return nil end
    local count = 0
    for _, _ in pairs(entries) do count = count + 1 end
    return count
end

local function buildStatus()
    local now = os.time()
    local players = countEntries(getServerPlayers)
    local worlds = countEntries(getActiveWorlds)
    if players ~= nil and players > peak then peak = players end
    local okID, id = tryCall(getServerID)
    local okName, name = tryCall(getServerName)
    local result = {
        success = true,
        monitorVersion = VERSION,
        status = "online",
        timestamp = now,
        monitorStartedAt = startedAt,
        monitorUptimeSeconds = math.max(0, now - startedAt),
        metricsAvailable = {players = players ~= nil, worlds = worlds ~= nil},
        players = {},
        worlds = {}
    }
    if okID and (type(id) == "number" or type(id) == "string") then result.serverId = id end
    if okName and type(name) == "string" then result.serverName = name end
    if players ~= nil then
        result.players.online = players
        result.players.observedPeak = peak
    end
    if worlds ~= nil then result.worlds.active = worlds end
    return result
end

if type(onHTTPRequest) ~= "function" then
    print("[WARN] [AshGTPS Monitor] HTTP callback unavailable")
    return
end

onHTTPRequest(function(req)
    local path = req and req.path or ""
    if path ~= "/monitor/health" and path ~= "/monitor/status"
        and path ~= "/monitor/health/" and path ~= "/monitor/status/" then
        return nil
    end
    if tostring(req.method or ""):lower() ~= "get" then
        return reply(405, '{"success":false,"error":"method not allowed"}')
    end
    if path == "/monitor/health" or path == "/monitor/health/" then
        return reply(200, '{"success":true,"monitorVersion":"1.0.0"}')
    end
    if type(json) ~= "table" or type(json.encode) ~= "function" then
        return reply(503, '{"success":false,"error":"JSON unavailable"}')
    end
    local ok, result = tryCall(buildStatus)
    if not ok then return reply(503, '{"success":false,"error":"metrics unavailable"}') end
    local encodedOK, encoded = tryCall(json.encode, result)
    if not encodedOK or type(encoded) ~= "string" then
        return reply(500, '{"success":false,"error":"encoding failed"}')
    end
    return reply(200, encoded)
end)

print("[SUCCESS] [AshGTPS Monitor] Loaded v" .. VERSION)
