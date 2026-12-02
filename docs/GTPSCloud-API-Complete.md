> Archived user reference (2026-11-04). The current official Type0 documentation at https://dash.gtps.cloud/docs/type0 could not be retrieved. Completeness and current runtime compatibility are not independently verified. References to companion example files are retained from the original.

# GTPSCloud Lua API Reference

Referensi terpadu API Lua GTPSCloud (Player, Callbacks, Global Functions, World, Utilities, semua class pendukung, plus data tambahan). Format: `- \`signature\` → \`return type\` — keterangan`. Versi LENGKAP: semua deskripsi dari dokumentasi asli dipertahankan.

**Catatan penting:**
- Method instance dipanggil dengan `:` (contoh `player:getName()`), fungsi namespace dengan `.` (contoh `timer.setTimeout(...)`).
- Script berjalan di **sandbox**: `os.date()` tidak tersedia (pakai `os.time()` + hitung manual, lihat modul FormatDate di Appendix A). `require` bersifat sandboxed.
- `→ void` tidak ditulis. Parameter bertanda `?` atau "optional" boleh dikosongkan.
- Callback didaftarkan dengan pola: `onXxxCallback(function(args) ... end)`.

## Daftar Isi

[Callbacks](#callbacks), [Player](#player), [World](#world), [Global Functions](#global-functions), [Utilities](#utilities), [Item](#item), [Tile](#tile), [InventoryItem](#inventoryitem), [GrowtopiaBot](#growtopiabot), [Drop](#drop), [ShopItem](#shopitem), [Guild](#guild), [IOTM](#iotm), [dir](#dir), [file](#file), [http](#http), [Texture](#texture), [Sprite](#sprite), [Font](#font), [bit](#bit), [os](#os), [sqlite](#sqlite), [SqliteDB](#sqlitedb), [timer](#timer), [ActiveEffects](#activeeffects), [RenderTexture](#rendertexture), [DiscordSlashCommandEvent](#discordslashcommandevent), [DiscordMessageCreateEvent](#discordmessagecreateevent), [PlayerSubscription](#playersubscription), [DiscordFormSubmitEvent](#discordformsubmitevent), [DiscordButtonClickEvent](#discordbuttonclickevent), [PlayerAutofarm](#playerautofarm), [DiscordBot](#discordbot)  
**Appendix:** A FormatDate · B Roles & Titles · C Audio (WAV/OGG) · D Punch IDs · E Playmod IDs · F Warna tombol · G Pola & konvensi dari contoh script · H Enum (stats, clothes, subscription, status, event). Contoh lengkap: `GTPSCloud_Examples.md` dan `GTPSCloud_Examples_Discord.md`


---

## Callbacks

Daftarkan callback untuk merespons event game. Argumen urut sesuai signature.

- `onPlayerChatCallback(function(world, player, message) ... end)` — Registers or documents the player chat callback. It receives world, player, message.
- `onBestWorldEndCallback(function(world, score) ... end)` — Registers or documents the best world end callback. It receives world, score.
- `onPlayerCommandCallback(function(world, player, command) ... end)` — Registers or documents the player command callback. It receives world, player, command.
- `onPlayerDialogCallback(function(world, player, data) ... end)` — Registers or documents the player dialog response callback. It receives world, player, dialogName. **Catatan:** dokumentasi asli menulis argumen ke-3 sebagai `dialogName`, tetapi semua script bawaan GTPSCloud memakainya sebagai **table `data`**: `data["dialog_name"]`, `data["buttonClicked"]`, nilai input lain lewat nama field-nya (lihat Appendix G). Return `true` jika sudah ditangani.
- `onPlayerProfileRequest(function(world, player, tabID, flags) ... end)` — dipanggil saat wrench/profil dibuka (dari contoh Player Profile, tidak ada di dokumentasi asli); return `true`. `tabID` mulai dari 1.
- `onPlayerLoginCallback(function(player) ... end)` — Registers or documents the player login callback. It receives player.
- `onPlayerFirstTimeLoginCallback(function(player) ... end)` — Registers or documents the first-time player login callback. It receives player.
- `onPlayerRegisterCallback(function(world, player) ... end)` — Registers or documents the player registration callback. It receives world, player.
- `onPlayerActionCallback(function(world, player, action) ... end)` — Registers or documents the player action packet callback. It receives world, player, action.
- `onPlayerEnterWorldCallback(function(world, player) ... end)` — Registers or documents the player entering a world callback. It receives world, player.
- `onPlayerValidateWorldCallback(function(world, player) ... end)` — Registers or documents the world validation for a player callback. It receives world, player.
- `onPlayerLeaveWorldCallback(function(world, player) ... end)` — Registers or documents the player leaving a world callback. It receives world, player.
- `onPlayerDisconnectCallback(function(player) ... end)` — Registers or documents the player disconnect callback. It receives player.
- `onPlayerDeathCallback(function(world, player, spikeKill) ... end)` — Registers or documents the player death callback. It receives world, player, spikeKill.
- `onPlayerTradeCallback(function(world, player, targetPlayer) ... end)` — Registers or documents the player trade callback. It receives world, player, targetPlayer.
- `onPlayerBoostClaimCallback(function(player) ... end)` — Registers or documents the player boost claim callback. It receives player.
- `onPlayerTrashCallback(function(world, player, itemID, itemCount) ... end)` — Registers or documents the player trashing an item callback. It receives world, player, itemID, itemCount.
- `onPlayerRecycleCallback(function(world, player, itemID, itemCount, gems) ... end)` — Registers or documents the player recycling an item callback. It receives world, player, itemID, itemCount, gems.
- `onPlayerCrimeCallback(function(world, player, rewardID, rewardAmount) ... end)` — Registers or documents the player crime reward callback. It receives world, player, rewardID, rewardAmount.
- `onPlayerSurgeryCallback(function(world, player, resultID, resultAmount, targetPlayer) ... end)` — Registers or documents the player surgery result callback. It receives world, player, resultID, resultAmount, targetPlayer.
- `onPlayerKillCallback(function(world, player, targetPlayer) ... end)` — Registers or documents the player kill event callback. It receives world, player, targetPlayer.
- `onPlayerPunchPlayerCallback(function(world, player, targetPlayer) ... end)` — Registers or documents the player punching another player callback. It receives world, player, targetPlayer.
- `onPlayerPunchNPCCallback(function(world, player, npc) ... end)` — Registers or documents the player punching an NPC callback. It receives world, player, npc.
- `onPlayerProviderCallback(function(world, player, tile, itemID, itemAmount) ... end)` — Registers or documents the provider collection callback. It receives world, player, tile, itemID, itemAmount.
- `onPlayerHarmonicCallback(function(world, player, tile, itemID, amount) ... end)` — Registers or documents the harmonic action reward callback. It receives world, player, tile, itemID, amount.
- `onPlayerGeigerCallback(function(world, player, itemID, amount) ... end)` — Registers or documents the Geiger action reward callback. It receives world, player, itemID, amount.
- `onPlayerCatchGhostCallback(function(world, player, jarID, amount) ... end)` — Registers or documents the ghost catch reward callback. It receives world, player, jarID, amount.
- `onPlayerDNACallback(function(world, player, resultID, resultAmount) ... end)` — Registers or documents the DNA result callback. It receives world, player, resultID, resultAmount.
- `onPlayerXPCallback(function(world, player, amount) ... end)` — Registers or documents the player XP change callback. It receives world, player, amount.
- `onPlayerFirePutOutCallback(function(world, player, tile) ... end)` — Registers or documents the player putting out fire callback. It receives world, player, tile.
- `onPlayerGemsObtainedCallback(function(world, player, amount) ... end)` — Registers or documents the player obtaining gems callback. It receives world, player, amount.
- `onPlayerEarnGrowtokenCallback(function(world, player, progressAmount) ... end)` — Registers or documents the player earning Growtoken progress callback. It receives world, player, progressAmount.
- `onPlayerTrainFishCallback(function(world, player) ... end)` — Registers or documents the player fish training callback. It receives world, player.
- `onPlayerVariantCallback(function(player, variant, delay, netID) ... end)` — Registers or documents the player variant packet callback. It receives player, variant, delay, netID.
- `onPlayerRawPacketCallback(function(player, packet) ... end)` — Registers or documents the player raw packet callback. It receives player, packet.
- `onServerReceiveRawPacketCallback(function(world, player, packet) ... end)` — Registers or documents the server receiving a raw packet callback. It receives world, player, packet.
- `onPlayerDropCallback(function(world, player, itemID, itemCount) ... end)` — Registers or documents the player dropping an item callback. It receives world, player, itemID, itemCount.
- `onPlayerLevelUPCallback(function(world, player, level) ... end)` — Registers or documents the player level up callback. It receives world, player, level.
- `onPlayerEquipClothingCallback(function(world, player, itemID) ... end)` — Registers or documents the player equipping clothing callback. It receives world, player, itemID.
- `onPlayerUnequipClothingCallback(function(world, player, itemID) ... end)` — Registers or documents the player unequipping clothing callback. It receives world, player, itemID.
- `onPlayerEquippedClothingCallback(function(world, player, itemID) ... end)` — Registers or documents the player clothing equipped confirmation callback. It receives world, player, itemID.
- `onPlayerUnequippedClothingCallback(function(world, player, itemID) ... end)` — Registers or documents the player clothing unequipped confirmation callback. It receives world, player, itemID.
- `onPlayerPickupItemCallback(function(world, player, itemID, itemCount) ... end)` — Registers or documents the player picking up an item callback. It receives world, player, itemID, itemCount.
- `onPlayerEnterDoorCallback(function(world, player, doorTarget, doorID) ... end)` — Registers or documents the player entering a door callback. It receives world, player, doorTarget, doorID.
- `onPlayerPlantCallback(function(world, player, tile) ... end)` — Registers or documents the player planting on a tile callback. It receives world, player, tile.
- `onPlayerHarvestCallback(function(world, player, tile) ... end)` — Registers or documents the player harvesting a tile callback. It receives world, player, tile.
- `onPlayerCatchFishCallback(function(world, player, rewardID, rewardAmount) ... end)` — Registers or documents the player catching fish or fishing reward callback. It receives world, player, rewardID, rewardAmount.
- `onTileWrenchCallback(function(world, player, tile) ... end)` — Registers or documents the tile wrench action callback. It receives world, player, tile.
- `onPlayerWrenchCallback(function(world, player, targetPlayer) ... end)` — Registers or documents the player wrench action callback. It receives world, player, targetPlayer.
- `onPlayerBlessingClaimCallback(function(world, player, blessingID) ... end)` — Registers or documents the player blessing claim callback. It receives world, player, blessingID.
- `onPlayerConvertItemCallback(function(world, player, itemID) ... end)` — Registers or documents the player item conversion callback. It receives world, player, itemID.
- `onPlayerAddFriendCallback(function(world, player, targetPlayer) ... end)` — Registers or documents the player adding a friend callback. It receives world, player, targetPlayer.
- `onTileBreakCallback(function(world, player, tile) ... end)` — Registers or documents the tile break callback. It receives world, player, tile.
- `onTilePlaceCallback(function(world, player, tile, itemID) ... end)` — Registers or documents the tile placement attempt callback. It receives world, player, tile, itemID.
- `onTilePlacedCallback(function(world, player, tile) ... end)` — Registers or documents the tile placement completion callback. It receives world, player, tile.
- `onTilePunchCallback(function(world, player, tile) ... end)` — Registers or documents the tile punch callback. It receives world, player, tile.
- `onPlayerConsumableCallback(function(world, player, tile, itemID, targetPlayer) ... end)` — Registers or documents the player consumable use callback. It receives world, player, tile, itemID, targetPlayer.
- `onEventChangedCallback(function(eventID, oldEventID) ... end)` — Registers or documents the server event change callback. It receives eventID, oldEventID.
- `onDiscordMessageCreateCallback(function(event) ... end)` — Registers or documents the Discord message creation callback. It receives event.
- `onDiscordButtonClickCallback(function(event) ... end)` — Registers or documents the Discord button click callback. It receives event.
- `onDiscordFormSubmitCallback(function(event) ... end)` — Registers or documents the Discord form submission callback. It receives event.
- `onDiscordBotReadyCallback(function() ... end)` — Registers or documents the Discord bot ready event callback. It receives no arguments.
- `onDiscordSlashCommandCallback(function(event) ... end)` — Registers or documents the Discord slash command callback. It receives event.
- `onPlayerDungeonEntitySlainCallback(function(world, player, entityType) ... end)` — Registers or documents the dungeon entity slain by a player callback. It receives world, player, entityType.
- `onPlayerStartopiaCallback(function(world, player, rewardID, rewardAmount, statusID) ... end)` — Registers or documents the Startopia reward callback. It receives world, player, rewardID, rewardAmount, statusID.
- `onPlayerPunchCallback(function(world, player, x, y) ... end)` — Registers or documents the player punch coordinates callback. It receives world, player, x, y.
- `onPlayerCookingCallback(function(world, player, resultID, resultAmount, accuracy) ... end)` — Registers or documents the player-cooking callback. The handler receives the world, player, result item ID, result amount and accuracy.
- `onPlayerActivateTileCallback(function(world, player, tile) ... end)` — Registers or documents the player activating a tile callback. It receives world, player, tile.
- `onPlayerVendingBuyCallback(function(world, player, tile, itemID, itemCount) ... end)` — Registers or documents the player buying from vending callback. It receives world, player, tile, itemID, itemCount.
- `onPlayerSpliceSeedCallback(function(world, player, tile, seedID) ... end)` — Registers or documents the player splicing seeds callback. It receives world, player, tile, seedID.
- `onPlayerCardBattleCallback(function(world, player, targetPlayer, rewardID, rewardAmount) ... end)` — Registers or documents the player card battle reward callback. It receives world, player, targetPlayer, rewardID, rewardAmount.
- `onPlayerDepositCallback(function(world, player, tile, itemID, itemCount) ... end)` — Registers or documents the player depositing an item callback. It receives world, player, tile, itemID, itemCount.
- `onGetTileExtraDataCallback(function(world, tile, gameVersion, refPlayer) ... end)` — Registers or documents the tile extra-data request callback. It receives world, tile, gameVersion, refPlayer.
- `onPlayerRoleChangedCallback(function(player, newRoleID, oldRoleID) ... end)` — Registers or documents the player role change callback. It receives player, newRoleID, oldRoleID.
- `onPlayerLoseCardBattleCallback(function(world, player, targetPlayer) ... end)` — Registers or documents the player losing a card battle callback. It receives world, player, targetPlayer.
- `onLeaderboardEndCallback(function(player, leaderboardType, rank) ... end)` — Registers or documents the leaderboard completion callback. It receives player, leaderboardType, rank.
- `onPlayerEarnAchievementCallback(function(world, player, achievementType) ... end)` — Registers or documents the player earning an achievement callback. It receives world, player, achievementType.
- `onPlayerSewCallback(function(world, player, resultID, resultAmount) ... end)` — Registers or documents the player sewing reward callback. It receives world, player, resultID, resultAmount.
- `onPlayerPetBattleCallback(function(world, player, targetPlayer) ... end)` — Registers or documents the player pet battle callback. It receives world, player, targetPlayer.
- `onPlayerGemsChangedCallback(function(world, player, previousGems) ... end)` — Registers or documents the player gem balance change callback. It receives world, player, previousGems.
- `onPlayerCoinsChangedCallback(function(world, player, previousCoins) ... end)` — Registers or documents the player coin balance change callback. It receives world, player, previousCoins.
- `onPlayerPlaymodAddedCallback(function(player, modType, lastsForSeconds, applier) ... end)` — Registers or documents the playmod added to a player callback. It receives player, modType, lastsForSeconds, applier.
- `onPlayerPlaymodRemovedCallback(function(player, modType) ... end)` — Registers or documents the playmod removed from a player callback. It receives player, modType.
- `onPlayerFishingStatusCallback(function(world, player, tile, status, itemID) ... end)` — Registers or documents the player fishing status update callback. It receives world, player, tile, status, itemID.
- `onPlayerStateChangedCallback(function(world, player, new_state, old_state) ... end)` — Registers or documents the player state changed callback. It receives world, player, new_state, old_state.
- `onPlayerMovedCallback(function(world, player, current_x, current_y, previous_x, previous_y) ... end)` — Registers or documents the player moved callback. It receives world, player, current_x, current_y, previous_x, previous_y.
- `onServerStopCallback(function() ... end)` — Called when the server is stopping.
- `onPlayerInfectCallback(function(world, player, targetPlayer) ... end)` — Called when a player infects another player.
- `onNameChangedCallback(function(world, player, oldName, changeType) ... end)` — Called when a player's name changes.
- `onPlayerRetrieveCallback(function(world, player, itemID, itemCount, tile) ... end)` — Called when a player retrieves an item from a tile.
- `onToolsUsedCallback(function(world, player, toolType, itemID, count) ... end)` — Called when a player uses a tool.

---

## Player

The Player class represents a player. Use these methods to interact with player data, inventory, appearance, and more.

- `Player:getName()` → `string` — Returns the name for this avatar.
- `Player:enterWorld(worldName, notification, bypass)` — Runs the enter world operation for this avatar. It uses worldName, notification, optional bypass.
- `Player:leaveWorld()` — Runs the leave world operation for this avatar.
- `Player:punchBlock(x, y)` — Runs the punch block operation for this avatar. It uses x, y.
- `Player:placeBlock(x, y, itemID)` — Runs the place block operation for this avatar. It uses x, y, itemID.
- `Player:getCleanName()` → `string` — Returns the clean name for this avatar.
- `Player:getRealName()` → `string` — Returns the real name for this avatar.
- `Player:getRealCleanName()` → `string` — Returns the real clean name for this avatar.
- `Player:getTotalWorldLocks()` → `number` — Returns the total world locks for this avatar.
- `Player:getUserID()` → `number` — Returns the user ID for this avatar.
- `Player:getPosX()` → `number` — Returns the pos x for this avatar.
- `Player:getPosY()` → `number` — Returns the pos y for this avatar.
- `Player:getBlockPosX()` → `number` — Returns the block pos x for this avatar.
- `Player:getBlockPosY()` → `number` — Returns the block pos y for this avatar.
- `Player:getMiddlePosX()` → `number` — Returns the middle pos x for this avatar.
- `Player:getMiddlePosY()` → `number` — Returns the middle pos y for this avatar.
- `Player:getNetID()` → `number` — Returns the net ID for this avatar.
- `Player:hasMod(modID)` → `boolean` — Checks whether this avatar has mod. It uses modID.
- `Player:hasRole(roleID)` → `boolean` — Checks whether this avatar has role. It uses roleID.
- `Player:setRole(roleID)` — Sets the role for this avatar. It uses roleID.
- `Player:addMod(modID, value)` — Adds mod data or value to this avatar. It uses modID, value.
- `Player:removeMod(modID)` — Removes the mod from this avatar. It uses modID.
- `Player:getMod(modID)` → `ActiveEffects?` — Returns the active effect for the given mod ID, or nil.
- `Player:changeItem(itemID, itemCount, addBackpack)` → `boolean` — Runs the change item operation for this avatar. It uses itemID, itemCount, addBackpack.
- `Player:getItemAmount(itemID)` → `number` — Returns the item amount for this avatar.
- `Player:getItemAmountBackpack(itemID)` → `number` — Returns the item amount backpack for this avatar.
- `Player:getXP()` → `number` — Returns the XP for this avatar.
- `Player:setXP(xp)` — Sets the XP for this avatar. It uses xp.
- `Player:removeXP(xp)` — Removes the XP from this avatar. It uses xp.
- `Player:getLevel()` → `number` — Returns the level for this avatar.
- `Player:getStats(statType)` → `number` — Returns the stats for this avatar.
- `Player:setStats(statType, statNumber)` — Sets the stats for this avatar. It uses statType, statNumber.
- `Player:getRequiredXP()` → `number` — Returns the required XP for this avatar.
- `Player:getGems()` → `number` — Returns the gems for this avatar.
- `Player:addGems(gems, instantSet, progressQuests)` — Adds gems to the avatar, updates the gem display, and optionally progresses gem-related quests.
- `Player:removeGems(gems, instantSet)` → `boolean` — Removes gems from the avatar and updates the gem display. Returns false if the avatar doesn't have enough.
- `Player:setGems(gems, instantSet)` → `boolean` — Sets the avatar gem balance and updates the client display according to the instant flag. Returns true.
- `Player:updateGems(instantSet)` — Refreshes the avatar gem display on the client.
- `Player:getAutofarm()` → `PlayerAutofarm` — Returns the autofarm for this avatar.
- `Player:onConsoleMessage(message, delay)` — Triggers the console message behavior for this avatar. It uses message, optional delay.
- `Player:playAudio(message)` — Plays the audio for the target client. It uses message.
- `Player:onDialogRequest(message, delay, callback)` — Shows a dialog. If callback is a function, it is registered for the dialog name found after end_dialog| in the message.
- `Player:onStoreRequest(message, delay)` — Triggers the store request behavior for this avatar. It uses message, optional delay.
- `Player:onStorePurchaseResult(message, delay)` — Triggers the store purchase result behavior for this avatar. It uses message, optional delay.
- `Player:onTalkBubble(netID, message, persistMessage, delay)` — Triggers the talk bubble behavior for this avatar. It uses netID, message, persistMessage, optional delay.
- `Player:onTextOverlay(message, delay)` — Triggers the text overlay behavior for this avatar. It uses message, optional delay.
- `Player:canFit(items)` → `boolean` — Checks whether the avatar inventory can fit the items. items is a table of { id, count } pairs.
- `Player:getCoins()` → `number` — Returns the coins for this avatar.
- `Player:addCoins(coins)` — Adds coins data or value to this avatar. It uses coins.
- `Player:setCoins(coins)` — Sets the coins for this avatar. It uses coins.
- `Player:removeCoins(coins, progressQuests)` → `boolean` — Removes the coins from this avatar. It uses coins, progressQuests.
- `Player:progressQuests(itemID, itemCount)` — Runs the progress quests operation for this avatar. It uses itemID, itemCount.
- `Player:upgradeInventorySpace(size)` — Runs the upgrade inventory space operation for this avatar. It uses size.
- `Player:removeInventorySpace(size)` — Removes the inventory space from this avatar. It uses size.
- `Player:setInventorySpace(newSize)` — Sets the inventory space for this avatar. It uses newSize.
- `Player:isMaxInventorySpace()` → `boolean` — Checks whether this avatar is max inventory space.
- `Player:getInventorySize()` → `number` — Returns the inventory size for this avatar.
- `Player:onRedeemMenu()` — Triggers the redeem menu behavior for this avatar.
- `Player:getWorldName()` → `string` — Returns the world name for this avatar.
- `Player:getWorld()` → `World` — Returns the world for this avatar.
- `Player:onGrow4GoodDonate()` — Triggers the grow4 good donate behavior for this avatar.
- `Player:getMods()` → `{ActiveEffects}` — Returns all active effects for this avatar.
- `Player:getClothingItemID(index)` → `number` — Returns the clothing item ID for this avatar.
- `Player:getSubscription(subType)` → `PlayerSubscription?` — Returns the subscription of the given type, or nil.
- `Player:addSubscription(Type, exp)` → `PlayerSubscription` — Adds a subscription of the given type. exp is the expiry timestamp; 0 makes it permanent.
- `Player:removeSubscription(type)` — Removes the subscription from this avatar. It uses type.
- `Player:getPlaytime()` → `number` — Returns the playtime for this avatar.
- `Player:setPlaytime(time)` — Sets the playtime for this avatar. It uses time.
- `Player:addPlaytime(time)` — Adds playtime data or value to this avatar. It uses time.
- `Player:getAccountCreationTime()` → `number` — Returns the account creation time for this avatar.
- `Player:setAccountCreationTime(time)` — Sets the account creation time for this avatar. It uses time.
- `Player:getAccountCreationDateStr()` → `string` — Returns the account creation date str for this avatar.
- `Player:getTransformProfileButtons()` → `string` — Returns the transform profile buttons for this avatar.
- `Player:onTradeHistoryUI(targetPlayer)` — Triggers the trade history UI behavior for this avatar. It uses optional targetPlayer.
- `Player:onBackpackUI(targetPlayer)` — Triggers the backpack UI behavior for this avatar. It uses optional targetPlayer.
- `Player:onMentorshipUI()` — Triggers the mentorship UI behavior for this avatar.
- `Player:onVouchersUI()` — Triggers the vouchers UI behavior for this avatar.
- `Player:onNameIconsUI(targetPlayer)` — Triggers the name icons UI behavior for this avatar. It uses optional targetPlayer.
- `Player:onWrenchIconsUI(targetPlayer)` — Triggers the wrench icons UI behavior for this avatar. It uses optional targetPlayer.
- `Player:onTitlesUI(targetPlayer)` — Triggers the titles UI behavior for this avatar. It uses optional targetPlayer.
- `Player:onAchievementsUI(targetPlayer)` — Triggers the achievements UI behavior for this avatar. It uses optional targetPlayer.
- `Player:onClothesUI(targetPlayer)` — Triggers the clothes UI behavior for this avatar. It uses optional targetPlayer.
- `Player:getClassicProfileContent(catType, flags)` → `string` — Returns the classic profile tab content. catType: 1 level up, 2 skills, 3 quests, 4 badges, 5 cheats, 6 locked worlds. flags is only used by the locked worlds tab.
- `Player:getDiscordID()` → `string` — Returns the discord ID for this avatar.
- `Player:onLinkDiscordUI()` — Triggers the link discord UI behavior for this avatar.
- `Player:onUnlinkDiscordUI()` — Triggers the unlink discord UI behavior for this avatar.
- `Player:getUnlockedAchievementsCount()` → `number` — Returns the unlocked achievements count for this avatar.
- `Player:getBackpackUsedSize()` → `number` — Returns the backpack used size for this avatar.
- `Player:onFavItemsUI()` — Triggers the fav items UI behavior for this avatar.
- `Player:onOnlineStatusUI()` — Triggers the online status UI behavior for this avatar.
- `Player:getOnlineStatus()` → `number` — Returns the online status for this avatar.
- `Player:onPersonalizeWrenchUI()` — Triggers the personalize wrench UI behavior for this avatar.
- `Player:getHomeWorldID()` → `number` — Returns the home world ID for this avatar.
- `Player:getProfileGuildInfo()` → `string` — Returns the profile guild info for this avatar.
- `Player:getSubscriptionInfo()` → `string` — Returns the subscription info for this avatar.
- `Player:getCardBattleInfo()` → `string` — Returns the card battle info for this avatar.
- `Player:getProfileAccessButton()` → `string` — Returns the profile access button for this avatar.
- `Player:getProfileGuildJoinButton()` → `string` — Returns the profile guild join button for this avatar.
- `Player:onBillboardUI()` — Triggers the billboard UI behavior for this avatar.
- `Player:onNotebookUI()` — Triggers the notebook UI behavior for this avatar.
- `Player:onGrowpassUI()` — Triggers the growpass UI behavior for this avatar.
- `Player:onGrowmojiUI()` — Triggers the growmoji UI behavior for this avatar.
- `Player:onGrow4GoodUI()` — Triggers the grow4 good UI behavior for this avatar.
- `Player:onTradeScanUI()` — Triggers the trade scan UI behavior for this avatar.
- `Player:getGuildID()` → `number` — Returns the guild ID for this avatar.
- `Player:onGuildNotebookUI()` — Triggers the guild notebook UI behavior for this avatar.
- `Player:onProfileUI(world, tab)` — Triggers the profile UI behavior for this avatar. It uses world, tab.
- `Player:onAddNotification(texture, message, audio, num, delay)` — Triggers the add notification behavior for this avatar. It uses texture, message, audio, num, optional delay.
- `Player:onParticleEffect(particleID, posX, posY, num, num2, delay)` — Triggers the particle effect behavior for this avatar. It uses particleID, posX, posY, num, num2, optional delay.
- `Player:setNextDialogRGBA(R, G, B, A)` — Sets the next dialog RGBA for this avatar. It uses R, G, B, A.
- `Player:resetDialogColor()` — Resets the dialog color for this avatar.
- `Player:setNextDialogBorderRGBA(R, G, B, A)` — Sets the next dialog border RGBA for this avatar. It uses R, G, B, A.
- `Player:updateStats(world, type, amount)` — Updates the stats for this avatar. It uses world, type, optional amount.
- `Player:getCountry()` → `string` — Returns the country for this avatar.
- `Player:setCountry(country)` — Sets the country for this avatar. It uses country.
- `Player:getPlatform()` → `string` — Returns the platform for this avatar.
- `Player:sendVariant(variantList, delay, netID)` — Sends a variant list packet to the online avatar. variantList is a table of strings, numbers, {x, y} vectors or {x, y, z} vectors.
- `Player:sendAction(action_str)` — Sends the action to the target client or service. It uses action_str.
- `Player:getInventoryItems()` → `{InventoryItem}` — Returns the inventory items for this avatar.
- `Player:disconnect()` — Runs the disconnect operation for this avatar.
- `Player:sendRawPacket(data)` — Sends the raw packet to the target client or service. It uses data.
- `Player:getType()` → `number` — Returns the type for this avatar.
- `Player:isFacingLeft()` → `boolean` — Checks whether this avatar is facing left.
- `Player:isOnline()` → `boolean` — Checks whether this avatar is online.
- `Player:addTitle(title_id)` — Adds title data or value to this avatar. It uses title_id.
- `Player:hasTitle(title_id)` → `boolean` — Checks whether this avatar has title. It uses title_id.
- `Player:removeTitle(title_id)` — Removes the title from this avatar. It uses title_id.
- `Player:getActiveTitles()` → `{any}` — Returns the active titles for this avatar.
- `Player:addActiveTitle(title_id)` — Adds active title data or value to this avatar. It uses title_id.
- `Player:removeActiveTitle(title_id)` — Removes the active title from this avatar. It uses title_id.
- `Player:addMail(mail)` — Adds a mail to the mailbox. Takes { titleID, titleLabel, titleDescription, longDescription, expireTime, rewards = { { id, count } } }.
- `Player:clearMailbox()` — Clears the mailbox for this avatar.
- `Player:setNickname(nickname)` — Sets the nickname for this avatar. It uses nickname.
- `Player:resetNickname()` — Resets the nickname for this avatar.
- `Player:getBankBalance()` → `number` — Returns the bank balance for this avatar.
- `Player:addBankBalance(balance)` — Adds bank balance data or value to this avatar. It uses balance.
- `Player:removeBankBalance(balance)` → `boolean` — Removes the bank balance from this avatar. It uses balance.
- `Player:setBankBalance(balance)` — Sets the bank balance for this avatar. It uses balance.
- `Player:setCountryFlagForeground(item_id)` — Sets the country flag foreground for this avatar. It uses item_id.
- `Player:setCountryFlagBackground(item_id)` — Sets the country flag background for this avatar. It uses item_id.
- `Player:getCountryFlagForeground()` → `number` — Returns the country flag foreground for this avatar.
- `Player:getCountryFlagBackground()` → `number` — Returns the country flag background for this avatar.
- `Player:addLevel(level)` — Adds level data or value to this avatar. It uses level.
- `Player:removeLevel(level)` — Removes the level from this avatar. It uses level.
- `Player:setLevel(level)` — Sets the level for this avatar. It uses level.
- `Player:ban(modDuration, reason, punishedBy, banDevice, banIP)` — Runs the ban operation for this avatar. It uses modDuration, reason, punishedBy, banDevice, banIP.
- `Player:setRoleQuestLevel(type, newLevel)` — Sets the role quest level for this avatar. It uses type, newLevel.
- `Player:getRoleQuestLevel(type)` → `number` — Returns the role quest level for this avatar.
- `Player:getIP()` → `string` — Returns the ip for this avatar.
- `Player:getRID()` → `string` — Returns the rid for this avatar.
- `Player:setPassword(tankIDPass)` — Sets the password for this avatar. It uses tankIDPass.
- `Player:getEmail()` → `string` — Returns the email for this avatar.
- `Player:getBackpackItems()` → `{InventoryItem}` — Returns the backpack items for this avatar.
- `Player:getGender()` → `number` — Returns the gender for this avatar.
- `Player:hasActiveBlessing(blessingID)` → `boolean` — Checks whether this avatar has active blessing. It uses blessingID.
- `Player:hasBlessing(blessingID)` → `boolean` — Checks whether this avatar has blessing. It uses blessingID.
- `Player:removeBlessing(blessingID)` — Removes the blessing from this avatar. It uses blessingID.
- `Player:addBlessing(blessingID)` — Adds blessing data or value to this avatar. It uses blessingID.
- `Player:checkPassword(password)` → `boolean` — Runs the check password operation for this avatar. It uses password.
- `Player:getDiscordInvites()` → `number` — Returns the discord invites for this avatar.
- `Player:doAction(str)` — Runs the do action operation for this avatar. It uses str.
- `Player:doRawPacket(data)` — Runs the do raw packet operation for this avatar. It uses data.
- `Player:getAltAccounts()` → `{Player}` — Returns the alt accounts for this avatar.
- `Player:getRole()` → `any` — Returns the role for this avatar.
- `Player:getTitles()` → `{any}` — Returns the titles for this avatar.
- `Player:getOwnedWorlds()` → `{number}` — Returns the owned worlds for this avatar.
- `Player:getRecentWorlds()` → `{number}` — Returns the recent worlds for this avatar.
- `Player:getAccessWorlds()` → `{number}` — Returns the access worlds for this avatar.
- `Player:getIPHistory()` → `{string}` — Returns the iphistory for this avatar.
- `Player:getRIDHistory()` → `{string}` — Returns the ridhistory for this avatar.
- `Player:getSmallLockedWorlds()` → `{number}` — Returns the small locked worlds for this avatar.
- `Player:setBroadcastWorld(worldName)` — Sets the broadcast world for this avatar. It uses worldName.
- `Player:getFriends()` → `{number}` — Returns the friends for this avatar.
- `Player:addFriend(second_player)` — Adds friend data or value to this avatar. It uses second_player.
- `Player:removeFriend(second_player)` — Removes the friend from this avatar. It uses second_player.
- `Player:getLifeGoals()` → `{any}` — Returns the life goals for this avatar.
- `Player:getBiweeklyQuests()` → `{any}` — Returns the biweekly quests for this avatar.
- `Player:getGrowpassPoints()` → `number` — Returns the growpass points for this avatar.
- `Player:addGrowpassPoints(points)` — Adds growpass points data or value to this avatar. It uses points.
- `Player:setGrowpassPoints(points)` — Sets the growpass points for this avatar. It uses points.
- `Player:adjustBlockHitCount(adjust)` — Runs the adjust block hit count operation for this avatar. It uses adjust.
- `Player:getAdjustedBlockHitCount()` → `number` — Returns the adjusted block hit count for this avatar.
- `Player:getPing()` → `number` — Returns the ping for this avatar.
- `Player:getDungeonScrolls()` → `number` — Returns the dungeon scrolls for this avatar.
- `Player:setDungeonScrolls(scrolls)` — Sets the dungeon scrolls for this avatar. It uses scrolls.
- `Player:hasGrowID()` → `boolean` — Checks whether this avatar has grow id.
- `Player:addNote(note)` — Adds note data or value to this avatar. It uses note.
- `Player:setAAPEnabled(aapEnabled)` — Sets the aapenabled for this avatar. It uses aapEnabled.
- `Player:setCustomAutofarmDelay(delay)` — Sets the custom autofarm delay for this avatar. It uses delay.
- `Player:getGameVersion()` → `number` — Returns the game version for this avatar.
- `Player:getItemEffects()` → `any` — Returns the item effects for this avatar.
- `Player:visualPunch(tile)` — Runs the visual punch operation for this avatar. It uses tile.
- `Player:visualBuild(tile)` — Runs the visual build operation for this avatar. It uses tile.
- `Player:getLastOnline()` → `number` — Returns the last online for this avatar.
- `Player:earnAchievement(type)` — Awards the achievement to this avatar. It uses type.
- `Player:getAchievements()` → `{any}` — Returns the achievements for this avatar.
- `Player:getActivePet()` → `any` — Returns the active pet for this avatar.
- `Player:getEffects()` → `any` — Returns { extra_gems, extra_xp, one_hit, break_range, build_range, drops = { { id, count, chance } } } for this avatar.
- `Player:setEffects(effects)` — Sets the custom effects for this avatar. Takes a table { extra_gems, extra_xp, one_hit, break_range, build_range, drops = { { id, count, chance } } }. All five numeric fields are required; drops is optional and replaces the existing drops.
- `Player:deleteEffects()` — Deletes the effects resource.
- `Player:getOverlappingTiles()` → `{Tile}` — Returns array of overlapping tiles with player.
- `Player:setLegendaryWizardTask(currentTaskNum)` — Set legendary wizard task ID for player.
- `Player:hasAccessToTile(tile, itemID, isSilent, ignoreReach)` → `boolean` — Check if player has access to tile.
- `Player:isPublicTile(tile)` → `boolean` — Check whatever the tile is public to the player or not.
- `Player:getState()` → `number` — Returns last registered state of the player.
- `Player:hasRoleFlag(flag)` → `boolean` — Check if player has role flag, returns boolean.
- `Player:moveToTile(tile)` → `boolean` — NPC only (created with world:createNPC). Pathfinds to the tile. Returns false if the path is blocked or the tile belongs to another world.
- `Player:moveToPos(x, y)` → `boolean` — NPC only. Pathfinds to integer pixel coordinates inside the world. Returns false on failure.
- `Player:isMoving()` → `boolean` — NPC only. Returns true while the NPC is still following a path.
- `Player:getMovementError()` → `string?` — NPC only. Returns the last movement error message, or nil.
- `Player:setLifeGoalQuestProgress(taskID, value)` — Sets the completed value of the life goal task with the given task ID. Completes it when the target is reached.
- `Player:setBiweeklyQuestProgress(taskID, value)` — Sets the completed value of the biweekly quest task with the given task ID. Completes it when the target is reached.
- `Player:triggerFindGeiger()` — Triggers the found-Geiger event for this avatar in its current world.
- `Player:setFishingWaitTime(time)` — Overrides the fishing wait time for this avatar.
- `Player:setSkinColor(r, g, b, a)` — Sets the skin color for this avatar and refreshes its appearance.
- `Player:createGuild(guildName, guildStatement)` — Creates a guild in the world the avatar owns. Errors if the avatar is already in a guild, doesn't own a World Lock world, or the name/statement is invalid (name 3-16 chars, statement 3-32 chars).

---

## World

The World class represents a Growtopia world. Use these methods to manage tiles, players, drops, and world properties.

- `World:getName()` → `string` — Returns the name for this world.
- `World:getOwner()` → `Player` — Returns the owner for this world.
- `World:setOwner(user_id)` — Sets the owner for this world. It uses user_id.
- `World:removeOwner()` — Removes the owner from this world.
- `World:addPunishment(player, type, expiresAt, reason, invoker_id)` — Adds a world punishment. expiresAt is stored as an absolute unix timestamp (use os.time() + seconds), not a duration.
- `World:removePunishment(player, type)` — Removes the punishment from this world. It uses player, type.
- `World:getPunishment(player, type)` → `any` — Returns the punishment for this world.
- `World:getAllPunishments()` → `{any}` — Returns the all punishments for this world.
- `World:getID()` → `number` — Returns the ID for this world.
- `World:getTile(x, y)` → `Tile` — Returns the tile for this world.
- `World:spawnItem(x, y, itemID, itemCount, center_item)` → `Drop?` — Spawns an item drop at the provided world coordinates. Returns the Drop, or nil if it couldn't spawn. center_item (1/0, default 1) adds a small random offset.
- `World:spawnGems(x, y, gemsCount, player)` — Spawns gem drops at the provided world coordinates, optionally attributed to a player.
- `World:adjustGems(player, tile, gemsCount, showParticles)` → `number` — Adjusts gems collected from a tile for the specified player and returns the gem count. showParticles: 1 shows particles.
- `World:onLoot(player, tile, gemsCount)` — Runs the world loot handling logic for a player and tile.
- `World:useItemEffect(netID, itemID, secondNetID, effectDelay)` — Runs the use item effect operation for this world. It uses netID, itemID, secondNetID, effectDelay.
- `World:useItemTileEffect(tile, netID, itemID, reverse, effectDelay)` — Runs the use item tile effect operation for this world. It uses tile, netID, itemID, reverse, effectDelay.
- `World:getPlayers()` → `{Player}` — Returns the players for this world.
- `World:getPlayersCount(show_all)` → `number` — Returns the players count for this world.
- `World:getVisiblePlayersCount()` → `number` — Returns the visible players count for this world.
- `World:isGameActive()` → `boolean` — Checks whether this world is game active.
- `World:onGameWinHighestScore()` — Triggers the game win highest score behavior for this world.
- `World:updateClothing(player)` — Updates the clothing for this world. It uses player.
- `World:onCreateChatBubble(posX, posY, message, persistMessage)` — Triggers the create chat bubble behavior for this world. It uses posX, posY, message, persistMessage.
- `World:onCreateExplosion(posX, posY, radius, power)` — Triggers the create explosion behavior for this world. It uses posX, posY, radius, power.
- `World:setTileForeground(tile, id, visual_update, player)` — Sets the tile foreground for this world. It uses tile, id, optional visual_update, optional player.
- `World:setTileBackground(tile, id, visual_update, player)` — Sets the tile background for this world. It uses tile, id, optional visual_update, optional player.
- `World:getWorldSizeX()` → `number` — Returns the world size x for this world.
- `World:getWorldSizeY()` → `number` — Returns the world size y for this world.
- `World:getWorldType()` → `number` — Returns the world type for this world.
- `World:getTiles()` → `{Tile}` — Returns the tiles for this world.
- `World:getEmptyTiles()` → `{Tile}` — Returns the empty tiles for this world.
- `World:getNoCollisionTiles()` → `{Tile}` — Returns the no collision tiles for this world.
- `World:getDroppedItems()` → `{Drop}` — Returns the dropped items for this world.
- `World:getTileDroppedItems(tile)` → `{Drop}` — Returns the tile dropped items for this world.
- `World:addXP(player, xp_amount)` — Adds XP data or value to this world. It uses player, xp_amount.
- `World:setPlayerPosition(player, x, y, no_packet)` — Sets the player position for this world. It uses player, x, y, optional no_packet.
- `World:removeDroppedItem(uid)` — Removes the dropped item from this world. It uses uid.
- `World:removeDroppedItemsByID(id)` — Removes the dropped items by ID from this world. It uses id.
- `World:removeAllDroppedItems()` — Removes the all dropped items from this world.
- `World:updateTile(tile, player)` — Updates the tile for this world. It uses tile, optional player.
- `World:sendPlayerMessage(player, message)` — Sends the player message to the target client or service. It uses player, message.
- `World:punchTile(tile, player)` — Runs the punch tile operation for this world. It uses tile, optional player.
- `World:placeTile(tile, id, player)` — Runs the place tile operation for this world. It uses tile, id, optional player.
- `World:hasTileAccess(player, tile)` → `boolean` — Checks whether the player has access to the specified tile.
- `World:hasAccess(player)` → `boolean` — Checks whether the player has world-level access.
- `World:addTileAccess(player, tile)` — Adds tile access data or value to this world. It uses player, tile.
- `World:addAccess(player, admin_type)` — Adds access data or value to this world. It uses player, admin_type.
- `World:removeTileAccess(player, tile)` — Removes the tile access from this world. It uses player, tile.
- `World:removeAllTileAccess()` — Removes the all tile access from this world.
- `World:removeAccess(player)` — Removes the access from this world. It uses player.
- `World:kill(player, force_respawn_on_white_door)` — Kills the player in this world and optionally forces respawn on the white door.
- `World:setClothing(player, item_id)` — Sets the clothing for this world. It uses player, item_id.
- `World:createNPC(name, x, y)` → `Player` — Creates the NPC resource or entry. It uses name, x, y.
- `World:removeNPC(player)` — Removes the NPC from this world. It uses player.
- `World:findNPCByName(name)` → `{Player}` — Runs the find npcby name operation for this world. It uses name.
- `World:getAllNPC()` → `{Player}` — Returns the all NPC for this world.
- `World:redeemCode(player, code)` — Redeems the code for this world. It uses player, code.
- `World:setWeather(weatherID)` — Sets the weather for this world. It uses weatherID.
- `World:getWorldLock()` → `Tile` — Returns the world lock for this world.
- `World:getMagplantRemoteTile(player)` → `Tile` — Returns the magplant remote tile for this world.
- `World:setMagplantRemoteTile(player, tile)` — Sets the magplant remote tile for this world. It uses player, tile.
- `World:hasFlag(flag)` → `boolean` — Checks whether this world has flag. It uses flag.
- `World:addFlag(flag)` — Adds flag data or value to this world. It uses flag.
- `World:useConsumable(player, tile, id, noCallback)` — Uses a consumable item for a player on a tile, optionally skipping callback execution.
- `World:spawnGhost(tile, id, sb, wd, sp)` — Spawns ghost in the relevant game context. It uses tile, id, sb, wd, sp.
- `World:findPathByTile(tile_1, tile_2, max_rad_x, max_rad_y)` → `{any}` — Runs the find path by tile operation for this world. It uses tile_1, tile_2, max_rad_x, max_rad_y.
- `World:isNuked()` → `boolean` — Checks whether this world is nuked.
- `World:nuke(ownerBanTime, adminsBanTime, everyoneElseBanTime)` — Nukes the world. Ban times are in minutes; pass 0 to skip that group.
- `World:removeNuke(unbanBannedUsers)` — Removes the nuke from this world. Pass 1 to also unban the users banned by it.
- `World:getGuildID()` → `number` — Returns the guild ID for this world.
- `World:getMachineCap(item_id)` → `number` — Returns the machine cap for this world.
- `World:setMachineCap(item_id, item_count)` — Sets the machine cap for this world. It uses item_id, item_count.
- `World:getMachineCaps()` → `{any}` — Returns the machine caps for this world.
- `World:removeMachineCap(item_id)` — Removes the machine cap from this world. It uses item_id.
- `World:getEffects()` → `any` — Returns { extra_gems, extra_xp, one_hit, break_range, build_range, drops = { { id, count, chance } } } for this world.
- `World:setEffects(effects)` — Sets the custom effects for this world. Takes a table { extra_gems, extra_xp, one_hit, break_range, build_range, drops = { { id, count, chance } } }. All five numeric fields are required; drops is optional and replaces the existing drops.
- `World:deleteEffects()` — Deletes the effects resource.
- `World:getCached(item_id)` → `{Tile}` — Returns the cached for this world.
- `World:delete()` — Runs the delete operation for this world.
- `World:save()` — Runs the save operation for this world.
- `World:new(name, sizeX, sizeY, worldType)` → `World` — Static: World.new(...). Creates a new unsaved world. Size max 255x255; worldType must be a valid world type.
- `World:newFromTemplate(name, templateName)` → `World` — Static: World.newFromTemplate(...). Creates a new world from an exported template file.
- `World:newFromGlobalTemplate(name, templateName)` → `World` — Static: World.newFromGlobalTemplate(...). Creates a new world from a global template file.
- `World:hasAccessByType(player, adminType)` → `boolean` — Checks whether the player has the given admin type in this world.
- `World:setTileOwner(tile, userID)` — Changes the owner of a small lock tile (and every tile it controls) to the given user ID.
- `World:export()` — Exports this world to a .dat file named after the world (max 100 exports). Errors on an unsafe world name.
- `World:import(importName)` — Imports a previously exported .dat file into this world. Errors if the file doesn't exist or the world is a guild world.

---

## Global Functions

Global utility functions available anywhere in your Lua scripts. No class prefix needed.

- `registerLuaPlaymod(config)` → `number` — Registers a playmod and returns its ID. Takes { modID, modName, onAddMessage, onRemoveMessage, iconID, changeSkin = {r, g, b, a}, modState = { ... }, changeMovementSpeed, changeAcceleration, changeGravity, changePunchStrength, changeBuildRange, changePunchRange, changeWaterMovementSpeed }. The first five fields are required.
- `registerLuaCommand(config)` — Registers a command. Takes { command, roleRequired, description }. roleRequired 0 means no role restriction.
- `registerLuaEvent(config)` — Registers a server event. Takes { id, title, description, message }.
- `registerLuaDailyEvent(config)` — Registers a daily event. Takes { id, title, description }.
- `registerLuaAchievement(config)` — Registers an achievement. Takes { id, icon_id, name, description }. id must be higher than 231.
- `registerLuaItem(config)` — Registers a custom item (and its seed, ID + 1). id must be even and in 21000-24999. All fields are required: id, effect_id, editable_type, item_category, action_type, name, texture, texture_hash, item_kind, texture_x, texture_y, collision_type, extra_file, break_hits, reset_time, grow_time, clothing_type, rarity, description, on_equip, on_remove, playmod, chi ("Earth"|"Water"|"Fire"|other), is_farmable (1/0), hit_sound_type, extra_options, extra_options_2, punch_options, audio_volume, seed_base, seed_overlay, tree_base, tree_leaves, seed_color_r/g/b/a, tree_color_r/g/b/a.
- `getItem(itemID)` → `Item` — Returns the item for this Lua API.
- `getItemsCount()` → `number` — Returns the items count for this Lua API.
- `getMaxItems()` → `number` — Returns the max items for this Lua API.
- `getRealGTItemsCount()` → `number` — Returns the real gtitems count for this Lua API.
- `getServerPlayers()` → `{Player}` — Returns the server players for this Lua API.
- `getServerWorlds()` → `{World}` — Returns the server worlds for this Lua API.
- `getAllPlayers()` → `{Player}` — Returns the all players for this Lua API.
- `getAllWorlds()` → `{World}` — Returns the all worlds for this Lua API.
- `getAllGuilds()` → `{Guild}` — Returns the all guilds for this Lua API.
- `reloadScripts()` — Reloads scripts from disk or server state.
- `reloadConfigs()` → `boolean` — Reloads configs from disk or server state. Returns whether the load succeeded.
- `reloadItems()` — Reloads items from disk or server state.
- `getPlayer(userID)` → `Player` — Returns the player for this Lua API.
- `getPlayerByName(playerName, client)` → `{Player}` — Returns the players matching the name. client is optional.
- `savePlayer(player)` — Saves player to persistent storage.
- `getActiveDailyOffers()` → `{ShopItem}` — Returns the active daily offers for this Lua API.
- `getEventOffers()` → `{ShopItem}` — Returns the event offers for this Lua API.
- `getCurrentServerEvent()` → `number` — Returns the current server event for this Lua API.
- `getCurrentServerDailyEvent()` → `number` — Returns the current server daily event for this Lua API.
- `getStoreItems()` → `{ShopItem}` — Returns the store items for this Lua API.
- `getIOTMItem(itemID)` → `IOTM` — Returns the iotmitem for this Lua API.
- `getEasterBuyTime(userID)` → `number` — Returns the easter buy time for this Lua API.
- `isDailyOfferPurchased(userID, storeItemID)` → `boolean` — Checks whether this Lua API is daily offer purchased.
- `addDailyOfferPurchased(userID, storeItemID)` — Adds daily offer purchased data or value to this Lua API. It uses userID, storeItemID.
- `getEasterEggs(userID)` → `number` — Returns the easter eggs for this Lua API.
- `formatStoreTime(targetTime, currentTime)` → `string` — Formats store time into a script-friendly string. It uses targetTime, currentTime.
- `getTopPlayerByBalance()` → `Player` — Returns the top player by balance for this Lua API.
- `getTopWorldByVisitors()` → `World` — Returns the top world by visitors for this Lua API.
- `print(...)` — Prints its arguments to the server console, separated by spaces.
- `getServerName()` → `string` — Returns the server name for this Lua API.
- `getServerID()` → `number` — Returns the server ID for this Lua API.
- `getNewsBanner()` → `string` — Returns the news banner for this Lua API.
- `getNewsBannerDimensions()` → `string` — Returns the news banner dimensions for this Lua API.
- `getTodaysDate()` → `string` — Returns the todays date for this Lua API.
- `getTodaysEvents()` → `string` — Returns the todays events for this Lua API.
- `getMaxLevel()` → `number` — Returns the max level for this Lua API.
- `getCurrentEventDescription()` → `string` — Returns the current event description for this Lua API.
- `getCurrentDailyEventDescription()` → `string` — Returns the current daily event description for this Lua API.
- `getCurrentRoleDayDescription()` → `string` — Returns the current role day description for this Lua API.
- `resetColor(message)` → `string` — Resets the color for this Lua API. It uses message.
- `formatTime(targetTime, currentTime)` → `string` — Formats time into a script-friendly string. It uses targetTime, currentTime.
- `getAchievementsCount()` → `number` — Returns the achievements count for this Lua API.
- `getWorld(WorldID)` → `World` — Returns the world for this Lua API.
- `getGuild(GuildID)` → `Guild` — Returns the guild for this Lua API.
- `getWorldByName(worldName)` → `World` — Returns the world by name for this Lua API.
- `saveWorld(world)` — Saves world to persistent storage.
- `worldExists(worldName)` → `boolean` — Runs the world exists operation for this Lua API. It uses worldName.
- `getActiveWorlds()` → `{World}` — Returns the active worlds for this Lua API.
- `getCorruptedSouls(userID)` → `number` — Returns the corrupted souls for this Lua API.
- `saveDataToServer(uniqueID, data)` — Saves a table as JSON under the given unique ID.
- `loadDataFromServer(uniqueID)` → `{any}` — Loads data from server from storage or server state. It uses uniqueID.
- `saveStringToServer(uniqueID, data)` — Saves string to server to persistent storage. It uses uniqueID, data.
- `loadStringFromServer(uniqueID)` → `string` — Loads string from server from storage or server state. It uses uniqueID.
- `addWorldMenuWorld(world_id, display_name, decimal_color, is_priority)` — Adds world menu world data or value to this Lua API. It uses world_id, display_name, decimal_color, is_priority.
- `removeWorldMenuWorld(world_id)` — Removes the world menu world from this Lua API. It uses world_id.
- `hideWorldMenuDefaultSpecialWorlds(hide_default_special_worlds)` — Runs the hide world menu default special worlds operation for this Lua API. It uses hide_default_special_worlds.
- `addSocialPortalButton(button_data, callback)` — Adds a social portal button. callback runs when the button is used.
- `getCurrencyShortName()` → `string` — Returns the currency short name for this Lua API.
- `getCurrencyLongName()` → `string` — Returns the currency long name for this Lua API.
- `getCurrencyMediumName()` → `string` — Returns the currency medium name for this Lua API.
- `getCurrencyIcon()` → `string` — Returns the currency icon for this Lua API.
- `addSidebarButton(sidebar_button)` — Adds sidebar button data or value to this Lua API. It uses sidebar_button.
- `removeSidebarButton(sidebar_button_name)` — Removes the sidebar button from this Lua API. It uses sidebar_button_name.
- `parseText(str)` → `{string}` — Parses text and returns the processed result. It uses str.
- `getBlessingName(blessingID)` → `string` — Returns the blessing name for this Lua API.
- `getBlessingInfo(blessingID)` → `string` — Returns the blessing info for this Lua API.
- `getBlessingRarity(blessingID)` → `string` — Returns the blessing rarity for this Lua API.
- `setGemEvent(boostGem)` — Sets the gem event for this Lua API. It uses boostGem.
- `setXPEvent(boostXp)` — Sets the xpevent for this Lua API. It uses boostXp.
- `getGemEvent()` → `number` — Returns the gem event for this Lua API.
- `getXPEvent()` → `number` — Returns the xpevent for this Lua API.
- `setEvent(event_id)` — Sets the event for this Lua API. It uses event_id.
- `setDailyEvent(daily_event_id)` — Sets the daily event for this Lua API. It uses daily_event_id.
- `queueRestart(in_seconds, full_restart, message)` — Runs the queue restart operation for this Lua API. It uses in_seconds, full_restart, optional message.
- `getRoles()` → `{any}` — Returns the roles for this Lua API.
- `getTitles()` → `{any}` — Returns the titles for this Lua API.
- `getPlaymods()` → `{any}` — Returns the playmods for this Lua API.
- `getHighestPriorityRole()` → `any` — Returns the highest priority role for this Lua API.
- `getEcoQuantity(itemID)` → `number` — Returns the eco quantity for this Lua API.
- `getEcoQuantityPlayers(itemID)` → `number` — Returns the eco quantity players for this Lua API.
- `getEcoQuantityWorlds(itemID)` → `number` — Returns the eco quantity worlds for this Lua API.
- `createRedeemCode(config)` → `string` — Creates a redeem code and returns it (empty string on failure). Takes { redeemCode, obtainGems, obtainCoins, obtainRole, redeemItems = { {id, count} }, maxUses, requireLevel, requireRole, requireGrowID (1/0), requirePlaytime, requireAccountAge, redeemTitles = { {titleID} } }. An empty or over-16-char redeemCode generates a random one.
- `setPlaymodDuration(playmod_id, seconds)` — Changes the duration of a playmod.
- `setBroadcastWorld(worldName)` — Sets the broadcast world for this Lua API. It uses worldName.
- `getJimDailyQuest()` → `any` — Returns the jim daily quest for this Lua API.
- `deleteAccount(id)` — Deletes the account resource. It uses id.
- `deleteWorld(id)` — Deletes the world resource. It uses id.
- `deleteGuild(id)` — Deletes the guild resource. It uses id.
- `getServerDefaultPort()` → `number` — Returns the server default port for this Lua API.
- `getEvents()` → `{any}` — Returns the events for this Lua API.
- `getDailyEvents()` → `{any}` — Returns the daily events for this Lua API.
- `getItemEffects()` → `{any}` — Returns the item effects for this Lua API.
- `getWorldEffects()` → `{any}` — Returns the world effects for this Lua API.
- `getPlayerEffects()` → `{any}` — Returns the player effects for this Lua API.
- `getRoleQuestDay()` → `number` — Returns the role quest day for this Lua API.
- `getAchievements()` → `{any}` — Returns the achievements for this Lua API.
- `getMachineCaps()` → `{any}` — Returns the machine caps for this Lua API.
- `hasFeatureEnabled(name)` → `boolean` — Checks whether this Lua API has feature enabled. It uses name.
- `createTemplate(backupName)` → `boolean` — Creates a server template (Diamond tier, max 10). Name is 3-32 chars of [a-zA-Z0-9._-] WITHOUT the .dat suffix.
- `applyTemplate(backupName)` → `boolean` — Applies a template and restarts the server (Diamond tier). backupName MUST include the .dat suffix.
- `getTemplates()` → `{any}` — Returns the templates for this Lua API.
- `hasTemplate(backupName)` → `boolean` — Checks whether a template exists (Diamond tier). backupName MUST include the .dat suffix.
- `deleteTemplate(backupName)` → `boolean` — Deletes a template (Diamond tier). backupName MUST include the .dat suffix.
- `includeClientFile(url, name)` → `any` — Downloads a PNG/RTTEX/RTPACK from url and syncs it to clients under name. name must match interface/<name>.rttex or game/<name>.rttex. Returns { url, name, size, width, height, hash }.
- `enableCaching(item_id)` — Enables caching for the target resource. It uses item_id.
- `disableCaching(item_id)` — Disables caching for the target resource. It uses item_id.
- `getServerDiscordLink()` → `string` — Returns the server Discord invite link from the config.
- `getServerDiscordHowToPlay()` → `string` — Returns the how-to-play Discord link from the config.
- `deleteExport(exportName)` → `boolean` — Deletes an exported world file. exportName must include the .dat suffix. Returns false if it doesn't exist.
- `addCombinerRecipe(id_1, count_1, id_2, count_2, id_3, count_3, result_id, result_count, combiner_id, builder_level, cook_level, water, startopia_level)` — Adds a 3-ingredient combiner recipe. Optional: combiner_id (default 952), builder_level, cook_level, water (1/0), startopia_level.
- `removeCombinerRecipe(id_1, count_1, id_2, count_2, id_3, count_3, result_id, result_count)` — Removes a combiner recipe matching the first eight arguments.
- `getCombinerRecipes()` → `{any}` — Returns all combiner recipes as { id_1, id_2, id_3, count_1, count_2, count_3, result_id, result_count, combiner_id, builder_level, cook_level, startopia_level, need_water }.
- `getSpecialStoreItems(player)` → `{string}` — Returns event-specific store button strings. The player is optional and used for per-player progress.
- `setGuildCreatePriceSSUP(price)` — Sets the guild creation price for Super Supporters.
- `setGuildCreatePriceSUP(price)` — Sets the guild creation price for Supporters.
- `setGuildCreatePriceNormal(price)` — Sets the guild creation price for regular players.

---

## Utilities

Timer, HTTP, File I/O, Database, and Bitwise operation utilities.


**Timer**

- `timer.setTimeout(seconds: number, callback: function, ...: any)` → `number (timerID)` — Schedules a callback to run once after the given seconds.
- `timer.setInterval(seconds: number, callback: function, ...: any)` → `number (timerID)` — Schedules a callback to repeat every given seconds.
- `timer.clear(id: number)` — Cancels a timeout or interval by timer ID.

**HTTP**

- `http.get(url: string)` — Performs an async HTTP GET request.
- `http.post(url: string, post_data: string)` — Performs an async HTTP POST request.

**File**

- `file.read(path: string)` → `string` — Reads a file from disk.
- `file.write(path: string, data: string)` — Writes data to a file.
- `file.exists(path: string)` → `boolean` — Checks whether a file exists.
- `file.delete(path: string)` — Deletes a file.
- `dir.create(path: string)` — Creates a directory.
- `dir.exists(path: string)` → `boolean` — Checks whether a directory exists.
- `dir.delete(path: string)` — Deletes a directory.

**Database**

- `db.open(path: string)` → `LuaDB` — Opens a SQLite database handle.
- `LuaDB:query(query: string)` — Runs a SQL query against the database.
- `LuaDB:close()` — Closes the database handle.

**Bitwise**

- `bit.band(a: number, b?: number)` → `number` — Bitwise AND operation.
- `bit.bor(a: number, b?: number)` → `number` — Bitwise OR operation.
- `bit.bxor(a: number, b?: number)` → `number` — Bitwise XOR operation.
- `bit.bnot(a: number)` → `number` — Bitwise NOT operation.
- `bit.lshift(a: number, b?: number)` → `number` — Left shift operation.
- `bit.rshift(a: number, b?: number)` → `number` — Logical right shift.
- `bit.arshift(a: number, b?: number)` → `number` — Arithmetic right shift.
- `bit.mod(a: number, b?: number)` → `number` — Bitmask modulo operation.

**Module**

- `require(modname: string)` — Loads a Lua module through the sandboxed require.

---

## Item

The Item class represents an item definition. Access item properties and metadata.

- `Item:getPlaymods()` → `{any}` — Returns the playmods for this item.
- `Item:getName()` → `string` — Returns the name for this item.
- `Item:setName(value)` — Sets the name for this item. It uses value.
- `Item:getDescription()` → `string` — Returns the description for this item.
- `Item:getID()` → `number` — Returns the ID for this item.
- `Item:getPrice()` → `number` — Returns the price for this item.
- `Item:setPrice(newPrice)` — Sets the price for this item. It uses newPrice.
- `Item:isObtainable()` → `boolean` — Checks whether this item is obtainable.
- `Item:getInfo()` → `{string}` — Returns the info for this item.
- `Item:getActionType()` → `number` — Returns the action type for this item.
- `Item:getRarity()` → `number` — Returns the rarity for this item.
- `Item:getGems(world, player)` → `number` — Returns the gems for this item.
- `Item:getXP(world, player)` → `number` — Returns the XP for this item.
- `Item:getGrowTime()` → `number` — Returns the grow time for this item.
- `Item:getCategoryType()` → `number` — Returns the category type for this item.
- `Item:getEditableType()` → `number` — Returns the editable type for this item.
- `Item:setCategoryType(value)` — Sets the category type for this item. It uses value.
- `Item:setEditableType(value)` — Sets the editable type for this item. It uses value.
- `Item:setGrowTime(value)` — Sets the grow time for this item. It uses value.
- `Item:setActionType(value)` — Sets the action type for this item. It uses value.
- `Item:setDescription(value)` — Sets the description for this item. It uses value.
- `Item:getTexture()` → `string` — Returns the texture for this item.
- `Item:getTextureHash()` → `number` — Returns the texture hash for this item.
- `Item:setTextureHash(hash)` — Sets the texture hash for this item. It uses hash.
- `Item:getTextureX()` → `number` — Returns the texture x for this item.
- `Item:getTextureY()` → `number` — Returns the texture y for this item.
- `Item:setTexture(value)` — Sets the texture for this item. It uses value.
- `Item:setTextureX(x)` — Sets the texture x for this item. It uses x.
- `Item:setTextureY(y)` — Sets the texture y for this item. It uses y.
- `Item:getClothingType()` → `number` — Returns the clothing type for this item.
- `Item:setClothingType(value)` — Sets the clothing type for this item. It uses value.
- `Item:getPricedRarity()` → `number` — Returns the priced rarity for this item.
- `Item:getEffects()` → `any` — Returns { extra_gems, extra_xp, one_hit, break_range, build_range, drops = { { id, count, chance } } } for this item.
- `Item:setEffects(effects)` — Sets the custom effects for this item. Takes a table { extra_gems, extra_xp, one_hit, break_range, build_range, drops = { { id, count, chance } } }. All five numeric fields are required; drops is optional and replaces the existing drops.
- `Item:deleteEffects()` — Deletes the effects resource.
- `Item:getObtainability()` → `string` — Returns the obtainability for this item.
- `Item:getMachineCap()` → `number` — Returns the machine cap for this item.
- `Item:setMachineCap(value)` — Sets the machine cap for this item. It uses value.
- `Item:removeMachineCap()` — Removes the machine cap from this item.
- `Item:getFarmability()` → `boolean` — Returns the farmability for this item.
- `Item:setFarmability(value)` — Sets the farmability for this item. It uses value.
- `Item:getMaxFruitDropCount()` → `number` — Returns the max fruit drop count for this item.
- `Item:getMinFruitDropCount()` → `number` — Returns the min fruit drop count for this item.
- `Item:getSpreadType()` → `number` — Returns the spread type for this item.
- `Item:setSpreadType(value)` — Sets the spread type for this item.
- `Item:getCollisionType()` → `number` — Returns the collision type for this item.
- `Item:setCollisionType(value)` — Sets the collision type for this item.
- `Item:getKindType()` → `number` — Returns the item kind for this item.
- `Item:setKindType(value)` — Sets the item kind for this item.
- `Item:getChi()` → `number` — Returns the chi element: 0 Earth, 1 Fire, 2 other, 3 Water, 4 none (clothes).

---

## Tile

The Tile class represents a single tile in a world. Access tile properties like foreground, background, and flags.

- `Tile:getTileID()` → `number` — Returns the tile ID for this tile.
- `Tile:getTileItem()` → `Item` — Returns the tile item for this tile.
- `Tile:getLastPunched()` → `number` — Returns the last punched for this tile.
- `Tile:getPosX()` → `number` — Returns the tile X position in pixels (tile X * 32).
- `Tile:getPosY()` → `number` — Returns the tile Y position in pixels (tile Y * 32).
- `Tile:getNote()` → `string` — Returns the note for this tile.
- `Tile:getTileForeground()` → `number` — Returns the tile foreground for this tile.
- `Tile:getTileBackground()` → `number` — Returns the tile background for this tile.
- `Tile:getTileData(data_type)` → `any` — Returns extra tile data. data_type: 0 seed fruits, 1 seed planted time, 2 magplant count, 3 vending count, 4 sign text, 5 door text, 6 door open, 7 door destination, 8 door ID, 9 vending item ID, 10 vending price, 11 vending earned, 12 display block item ID, 13 magplant item ID, 14 magplant active, 15 magplant magnet, 16 magplant space, 17 magplant gems, 18 magplant second item ID, 19 magplant enabled, 20 magplant harvest trees, 21 magplant collect seeds.
- `Tile:setTileData(data_type, data_value)` — Sets extra tile data. Same data_type values as getTileData. Boolean fields take 1 or 0.
- `Tile:setTileDataInt(data_type, data_value)` — Alias of setTileData.
- `Tile:getFlags()` → `number` — Returns the flags for this tile.
- `Tile:setFlags(flags)` — Sets the flags for this tile. It uses flags.

---

## InventoryItem

Methods and properties for the InventoryItem class.

- `InventoryItem:getItemID()` → `number` — Returns the item ID for this avatar player inventory item.
- `InventoryItem:getItemCount()` → `number` — Returns the item count for this avatar player inventory item.

---

## GrowtopiaBot

Methods and properties for the GrowtopiaBot class.

- `GrowtopiaBot:start()` — Runs the start operation for this growtopia bot.
- `GrowtopiaBot:onReceiveVariantCallback(callback)` — Sets the callback that runs when the bot receives a variant packet.
- `GrowtopiaBot:onReceiveTextCallback(callback)` — Sets the callback that runs when the bot receives a text packet.
- `GrowtopiaBot:onReceiveRawCallback(callback)` — Sets the callback that runs when the bot receives a raw game packet.
- `GrowtopiaBot:onReceiveTrackCallback(callback)` — Sets the callback that runs when the bot receives a track packet.
- `GrowtopiaBot:sendStr(type, str)` — Sends the str to the target client or service. It uses type, str.
- `GrowtopiaBot:sendRaw(data)` — Sends the raw to the target client or service. It uses data.
- `GrowtopiaBot:reconnect()` — Runs the reconnect operation for this growtopia bot.
- `GrowtopiaBot:new(token)` → `GrowtopiaBot` — Static: GrowtopiaBot.new(token). Validates the bot verification token with the controller and creates a bot. Errors if the token is invalid.

---

## Drop

Methods and properties for the Drop class.

- `Drop:getItemID()` → `number` — Returns the item ID for this drop.
- `Drop:getItemCount()` → `number` — Returns the item count for this drop.
- `Drop:getPosX()` → `number` — Returns the pos x for this drop.
- `Drop:getPosY()` → `number` — Returns the pos y for this drop.
- `Drop:getUID()` → `number` — Returns the uid for this drop.
- `Drop:getFlags()` → `number` — Returns the flags for this drop.

---

## ShopItem

Methods and properties for the ShopItem class.

- `ShopItem:getCategory()` → `string` — Returns the category for this shop item.
- `ShopItem:getTexture()` → `string` — Returns the texture for this shop item.
- `ShopItem:getTexturePosX()` → `number` — Returns the texture pos x for this shop item.
- `ShopItem:getTexturePosY()` → `number` — Returns the texture pos y for this shop item.
- `ShopItem:getItemID()` → `number` — Returns the item ID for this shop item.
- `ShopItem:getTitle()` → `string` — Returns the title for this shop item.
- `ShopItem:getDescription()` → `string` — Returns the description for this shop item.
- `ShopItem:getPrice()` → `number` — Returns the price for this shop item.
- `ShopItem:isRPC()` → `boolean` — Checks whether this shop item is rpc.
- `ShopItem:isGrowtoken()` → `boolean` — Checks whether this shop item is growtoken.
- `ShopItem:isVoucher()` → `boolean` — Checks whether this shop item is voucher.
- `ShopItem:getRequiredEvent()` → `number` — Returns the required event for this shop item.
- `ShopItem:getItemsDescription()` → `string` — Returns the items description for this shop item.
- `ShopItem:getItems()` → `{any}` — Returns the items for this shop item.
- `ShopItem:makePurchaseItems(Count)` → `{any}` — Runs the make purchase items operation for this shop item. It uses Count.
- `ShopItem:getRollAmount()` → `number` — Returns the roll amount for this shop item.
- `ShopItem:isRandom()` → `boolean` — Checks whether this shop item is random.

---

## Guild

Methods and properties for the Guild class.

- `Guild:getTitle()` → `string` — Returns the title for this guild.
- `Guild:getDescription()` → `string` — Returns the description for this guild.
- `Guild:getNotebook()` → `string` — Returns the notebook for this guild.
- `Guild:getID()` → `number` — Returns the ID for this guild.
- `Guild:getWorldID()` → `number` — Returns the world ID for this guild.
- `Guild:getXP()` → `number` — Returns the XP for this guild.
- `Guild:getLevel()` → `number` — Returns the level for this guild.
- `Guild:getPoints()` → `number` — Returns the points for this guild.
- `Guild:getSettings()` → `number` — Returns the settings for this guild.
- `Guild:getCreatedDate()` → `number` — Returns the created date for this guild.
- `Guild:getMascotForegroundID()` → `number` — Returns the mascot foreground ID for this guild.
- `Guild:getMascotBackgroundID()` → `number` — Returns the mascot background ID for this guild.
- `Guild:getDisplayGuildMascot()` → `number` — Returns the display guild mascot for this guild.
- `Guild:getOnlinePlayers()` → `{Player}` — Returns the online players for this guild.
- `Guild:setXP(xp)` — Sets the guild XP, capped just below the XP needed for the next level.
- `Guild:addXP(xp)` — Adds XP to the guild and handles level ups.
- `Guild:setLevel(level)` — Sets the guild level (max 15).

---

## IOTM

Methods and properties for the IOTM class.

- `IOTM:getID()` → `number` — Returns the ID for this iotm.
- `IOTM:getAmount()` → `number` — Returns the amount for this iotm.
- `IOTM:setAmount(newAmount)` — Sets the amount for this iotm. It uses newAmount.

---

## dir

Methods and properties for the dir class.

- `dir:create(path)` → `boolean` — Creates a directory (and parents) inside localStorage. Returns true.
- `dir:exists(path)` → `boolean` — Checks whether a directory inside localStorage exists.
- `dir:delete(path)` → `boolean` — Recursively deletes a directory inside localStorage. Returns true.

---

## file

Methods and properties for the file class.

- `file:read(path)` → `string` — Reads a file inside the server's localStorage folder. Errors if the path is unsafe, missing or too large.
- `file:write(path, data)` → `boolean` — Writes (truncates) a file inside localStorage, creating parent folders. Returns true.
- `file:exists(path)` → `boolean` — Checks whether a path inside localStorage exists.
- `file:delete(path)` → `boolean` — Deletes a file inside localStorage. Returns true.

---

## http

Methods and properties for the http class.

- `http:get(url, headers)` → `string, number` — Async: must run inside a coroutine. Yields until the request finishes, then resumes with (body, statusCode). statusCode is -1 on failure and body is the error. Blocks local/private IPs; rate limited to one call per 50 ms per thread. headers is an optional { name = value } table.
- `http:post(url, headers, postData)` → `string, number` — Async: must run inside a coroutine. Same behavior as http.get, but sends postData as the request body.

---

## Texture

Methods and properties for the Texture class.

- `Texture:loadFromFile(path)` — Loads from file from storage or server state. It uses path.
- `Texture:new()` → `Texture` — Runs the new operation for this texture.

---

## Sprite

Methods and properties for the Sprite class.

- `Sprite:setScale(x, y)` — Sets the scale for this sprite. It uses x, y.
- `Sprite:setPosition(x, y)` — Sets the position for this sprite. It uses x, y.
- `Sprite:setRect(x, y, width, height)` — Sets the rect for this sprite. It uses x, y, width, height.
- `Sprite:setTexture(texture)` — Sets the texture used by this sprite.
- `Sprite:new()` → `Sprite` — Runs the new operation for this sprite.

---

## Font

Methods and properties for the Font class.

- `Font:loadFromFile(path)` — Loads from file from storage or server state. It uses path.
- `Font:new()` → `Font` — Runs the new operation for this font.

---

## bit

Methods and properties for the bit class.

- `bit:band(a, b)` → `number` — Bitwise AND.
- `bit:bor(a, b)` → `number` — Bitwise OR.
- `bit:bxor(a, b)` → `number` — Bitwise XOR.
- `bit:bnot(a)` → `number` — Bitwise NOT.
- `bit:lshift(a, n)` → `number` — Logical left shift.
- `bit:rshift(a, n)` → `number` — Logical right shift.
- `bit:arshift(a, n)` → `number` — Arithmetic right shift.
- `bit:mod(a, b)` → `number` — Modulo.

---

## os

Methods and properties for the os class.

- `os:time()` → `number` — Returns the current unix time in seconds. Only this function exists in the sandboxed os table.

---

## sqlite

Methods and properties for the sqlite class.

- `sqlite:open(path)` → `SqliteDB` — Opens (or creates) a SQLite database inside localStorage. ATTACH/DETACH and extension loading are disabled. Returns nil and an error message on failure.

---

## SqliteDB

Methods and properties for the SqliteDB class.

- `SqliteDB:query(sql)` → `any` — Runs one SQL statement. SELECT returns a table of rows (all values are strings); other statements return (true, lastInsertRowID); errors return (nil, message).
- `SqliteDB:close()` — Closes the database.

---

## timer

Methods and properties for the timer class.

- `timer:setTimeout(seconds, callback, ...)` → `number` — Runs callback once after the given seconds. Extra arguments are passed to the callback. Returns a timer ID.
- `timer:setInterval(seconds, callback, ...)` → `number` — Runs callback repeatedly every given seconds. Extra arguments are passed to the callback. Returns a timer ID.
- `timer:clear(id)` — Cancels a timer created with setTimeout or setInterval.

---

## ActiveEffects

Methods and properties for the ActiveEffects class.

- `ActiveEffects:getType()` → `number` — Returns the playmod/effect type ID.
- `ActiveEffects:getExpireTime()` → `number` — Returns the unix timestamp when this effect expires.
- `ActiveEffects:getName(player)` → `string` — Returns the effect name for the given avatar.
- `ActiveEffects:getDescription(player)` → `string` — Returns the effect description for the given avatar.
- `ActiveEffects:getItemID()` → `number` — Returns the icon item ID for this effect.

---

## RenderTexture

Methods and properties for the RenderTexture class.

- `RenderTexture:getWidth()` → `number` — Returns the width for this render texture.
- `RenderTexture:getHeight()` → `number` — Returns the height for this render texture.
- `RenderTexture:clear(r, g, b, a)` — Runs the clear operation for this render texture. It uses r, g, b, a.
- `RenderTexture:saveToFile(path)` — Saves to file to persistent storage. It uses path.
- `RenderTexture:draw(sprite)` — Draws a sprite onto this render texture.
- `RenderTexture:display()` — Runs the display operation for this render texture.
- `RenderTexture:drawText(font, str, x, y, size, r, g, b, a)` — Draws text onto this render texture.
- `RenderTexture:getTextSize(font, str, size)` → `number, number` — Returns the width and height of the text for the given font and size.
- `RenderTexture:new(width, height)` → `RenderTexture` — Static: RenderTexture.new(width, height). Both must be integers from 1 to 1024.
- `RenderTexture:drawRectangle(x, y, width, height, r, g, b, a)` — Draws a filled rectangle. Colors must be integers 0-255; coordinates within 16384 px.
- `RenderTexture:toPNG()` → `string` — Flushes the texture and returns it as PNG-encoded bytes in a string.

---

## DiscordSlashCommandEvent

Methods and properties for the DiscordSlashCommandEvent class.

- `DiscordSlashCommandEvent:getCommandName()` → `string` — Returns the command name for this discord slash command event.
- `DiscordSlashCommandEvent:getParameter(parameter)` → `string` — Returns the parameter for this discord slash command event.
- `DiscordSlashCommandEvent:getPlayer()` → `Player` — Returns the player for this discord slash command event.
- `DiscordSlashCommandEvent:getChannelID()` → `string` — Returns the channel ID for this discord slash command event.
- `DiscordSlashCommandEvent:getAuthorID()` → `string` — Returns the author ID for this discord slash command event.
- `DiscordSlashCommandEvent:reply(channelID, content, components, flags, embed, attachments)` — Replies to the slash command. components = { { {type="button", label, style="primary|secondary|success|danger", id, emoji} } } (each inner table is one action row); embed = { title, description, color, url, image, thumbnail, footer, timestamp, author = {name, icon}, fields = { {name, value, inline} } } (image, thumbnail and url accept a string or { url = ... }).
- `DiscordSlashCommandEvent:editOriginalResponse(channelID, content, components, flags, embed, attachments)` — Edits the original slash command response.
- `DiscordSlashCommandEvent:dialog(modal)` — Opens a modal form. Takes { id, title, components = { {type="text", id, label, placeholder, min, max, style="short|paragraph"} } }.
- `DiscordSlashCommandEvent:thinking(ephemeral)` — Runs the thinking operation for this discord slash command event. It uses optional ephemeral.
- `DiscordSlashCommandEvent:getRoles()` → `{string}` — Returns the roles for this discord slash command event.
- `DiscordSlashCommandEvent:delete()` — Deletes the original interaction response.

---

## DiscordMessageCreateEvent

Methods and properties for the DiscordMessageCreateEvent class.

- `DiscordMessageCreateEvent:getContent()` → `string` — Returns the content for this discord message create event.
- `DiscordMessageCreateEvent:getPlayer()` → `Player` — Returns the player for this discord message create event.
- `DiscordMessageCreateEvent:getChannelID()` → `string` — Returns the channel ID for this discord message create event.
- `DiscordMessageCreateEvent:getAuthorID()` → `string` — Returns the author ID for this discord message create event.
- `DiscordMessageCreateEvent:isBot()` → `boolean` — Checks whether this discord message create event is bot.
- `DiscordMessageCreateEvent:reply(content, components, flags, mention_replied_user, embed)` — Replies to the message. components = { { {type="button", label, style="primary|secondary|success|danger", id, emoji} } } (each inner table is one action row); embed = { title, description, color, url, image, thumbnail, footer, timestamp, author = {name, icon}, fields = { {name, value, inline} } } (image, thumbnail and url accept a string or { url = ... }).
- `DiscordMessageCreateEvent:getMentionedUsers()` → `{string}` — Returns the mentioned users for this discord message create event.
- `DiscordMessageCreateEvent:getMessageID()` → `string` — Returns the message ID for this discord message create event.
- `DiscordMessageCreateEvent:getRoles()` → `{string}` — Returns the roles for this discord message create event.
- `DiscordMessageCreateEvent:delete()` — Deletes the message this event was created for.

---

## PlayerSubscription

Methods and properties for the PlayerSubscription class.

- `PlayerSubscription:getType()` → `number` — Returns the type for this avatar player subscription.
- `PlayerSubscription:getExpireTime()` → `number` — Returns the expire time for this avatar player subscription.
- `PlayerSubscription:getActivationTime()` → `number` — Returns the activation time for this avatar player subscription.
- `PlayerSubscription:isPermanent()` → `boolean` — Checks whether this avatar player subscription is permanent.
- `PlayerSubscription:getNextRewardTime()` → `number` — Returns the next reward time for this avatar player subscription.

---

## DiscordFormSubmitEvent

Methods and properties for the DiscordFormSubmitEvent class.

- `DiscordFormSubmitEvent:getCustomID()` → `string` — Returns the custom ID for this discord form submit event.
- `DiscordFormSubmitEvent:getPlayer()` → `Player` — Returns the player for this discord form submit event.
- `DiscordFormSubmitEvent:getChannelID()` → `string` — Returns the channel ID for this discord form submit event.
- `DiscordFormSubmitEvent:getAuthorID()` → `string` — Returns the author ID for this discord form submit event.
- `DiscordFormSubmitEvent:getValue(id)` → `string` — Returns the value for this discord form submit event.
- `DiscordFormSubmitEvent:reply(content, components, flags, embed, attachments)` — Replies to the interaction. components = { { {type="button", label, style="primary|secondary|success|danger", id, emoji} } } (each inner table is one action row); embed = { title, description, color, url, image, thumbnail, footer, timestamp, author = {name, icon}, fields = { {name, value, inline} } } (image, thumbnail and url accept a string or { url = ... }).
- `DiscordFormSubmitEvent:getMessageID()` → `string` — Returns the message ID for this discord form submit event.
- `DiscordFormSubmitEvent:getRoles()` → `{string}` — Returns the roles for this discord form submit event.
- `DiscordFormSubmitEvent:delete()` — Deletes the source message. Errors if the form was opened from a slash command.
- `DiscordFormSubmitEvent:editOriginalResponse(content, components, flags, embed, attachments)` — Edits the original interaction response.

---

## DiscordButtonClickEvent

Methods and properties for the DiscordButtonClickEvent class.

- `DiscordButtonClickEvent:getCustomID()` → `string` — Returns the custom ID for this discord button click event.
- `DiscordButtonClickEvent:getPlayer()` → `Player` — Returns the player for this discord button click event.
- `DiscordButtonClickEvent:getChannelID()` → `string` — Returns the channel ID for this discord button click event.
- `DiscordButtonClickEvent:getAuthorID()` → `string` — Returns the author ID for this discord button click event.
- `DiscordButtonClickEvent:reply(content, components, flags, embed, attachments)` — Replies to the interaction. components = { { {type="button", label, style="primary|secondary|success|danger", id, emoji} } } (each inner table is one action row); embed = { title, description, color, url, image, thumbnail, footer, timestamp, author = {name, icon}, fields = { {name, value, inline} } } (image, thumbnail and url accept a string or { url = ... }).
- `DiscordButtonClickEvent:dialog(modal)` — Opens a modal form. Takes { id, title, components = { {type="text", id, label, placeholder, min, max, style="short|paragraph"} } }.
- `DiscordButtonClickEvent:getMessageID()` → `string` — Returns the message ID for this discord button click event.
- `DiscordButtonClickEvent:editOriginalResponse(content, components, flags, embed, attachments)` — Edits the original interaction response.
- `DiscordButtonClickEvent:getRoles()` → `{string}` — Returns the roles for this discord button click event.
- `DiscordButtonClickEvent:delete()` — Deletes the message the button is attached to.

---

## PlayerAutofarm

Methods and properties for the PlayerAutofarm class.

- `PlayerAutofarm:getTargetBlockID()` → `number` — Returns the target block ID for this avatar player autofarm.
- `PlayerAutofarm:setTargetBlockID(targetBlock)` — Sets the target block ID for this avatar player autofarm. It uses targetBlock.
- `PlayerAutofarm:getNextPosX()` → `number` — Returns the next pos x for this avatar player autofarm.
- `PlayerAutofarm:setNextPosX(x)` — Sets the next pos x for this avatar player autofarm. It uses x.
- `PlayerAutofarm:getNextPosY()` → `number` — Returns the next pos y for this avatar player autofarm.
- `PlayerAutofarm:setNextPosY(y)` — Sets the next pos y for this avatar player autofarm. It uses y.
- `PlayerAutofarm:getDelay()` → `number` — Returns the delay for this avatar player autofarm.
- `PlayerAutofarm:setDelay(autofarmDelay)` — Sets the delay for this avatar player autofarm. It uses autofarmDelay.
- `PlayerAutofarm:getSlots()` → `number` — Returns the slots for this avatar player autofarm.
- `PlayerAutofarm:setSlots(autofarmSlots)` — Sets the slots for this avatar player autofarm. It uses autofarmSlots.

---

## DiscordBot

Methods and properties for the DiscordBot class.

- `DiscordBot:messageCreate(channelID, content, components, flags, type, embed, attachments)` → `any` — Sends a message to a channel. Returns a request object. Optional: flags, type, embed, attachments (see LuaDiscordHelpers.h). components = { { {type="button", label, style="primary|secondary|success|danger", id, emoji} } } (each inner table is one action row); embed = { title, description, color, url, image, thumbnail, footer, timestamp, author = {name, icon}, fields = { {name, value, inline} } } (image, thumbnail and url accept a string or { url = ... }). Call with a dot, not a colon (DiscordBot.method(...)), because argument 1 is the first real argument.
- `DiscordBot:directMessageCreate(userID, content, components, flags, type, embed, attachments)` — Sends a direct message to a user. components = { { {type="button", label, style="primary|secondary|success|danger", id, emoji} } } (each inner table is one action row); embed = { title, description, color, url, image, thumbnail, footer, timestamp, author = {name, icon}, fields = { {name, value, inline} } } (image, thumbnail and url accept a string or { url = ... }). Call with a dot, not a colon (DiscordBot.method(...)), because argument 1 is the first real argument.
- `DiscordBot:messageDelete(messageID, channelID)` — Deletes a message. Call with a dot, not a colon (DiscordBot.method(...)), because argument 1 is the first real argument.
- `DiscordBot:messageEdit(messageID, channelID, content, components, flags, type, embed)` — Edits a message's content, components and embed. Call with a dot, not a colon (DiscordBot.method(...)), because argument 1 is the first real argument.
- `DiscordBot:globalCommandCreate(name, description, options)` — Registers a global slash command. options = { {type="string|integer|user", name, description, required} }. Call with a dot, not a colon (DiscordBot.method(...)), because argument 1 is the first real argument.
- `DiscordBot:guildMemberSetNickname(guildID, userID, nick)` — Sets a guild member nickname. Call with a dot, not a colon (DiscordBot.method(...)), because argument 1 is the first real argument.
- `DiscordBot:guildMemberRemoveRole(guildID, userID, roleID)` — Removes a role from a guild member. Call with a dot, not a colon (DiscordBot.method(...)), because argument 1 is the first real argument.
- `DiscordBot:guildMemberAddRole(guildID, userID, roleID)` — Adds a role to a guild member. Call with a dot, not a colon (DiscordBot.method(...)), because argument 1 is the first real argument.
- `DiscordBot:guildMemberGetRoles(guildID, userID, callback)` — Fetches a member's role IDs (as strings) and passes them as a table to callback. Call with a dot, not a colon (DiscordBot.method(...)), because argument 1 is the first real argument.
- `DiscordBot:channelCreate(guildID, options)` → `any` — Creates a text channel in the guild. Returns a request object. Call with a dot, not a colon (DiscordBot.method(...)), because argument 1 is the first real argument.
- `DiscordBot:channelEdit(channelID, options)` → `any` — Edits a channel. Returns a request object. Call with a dot, not a colon (DiscordBot.method(...)), because argument 1 is the first real argument.
- `DiscordBot:channelDelete(channelID)` → `any` — Deletes a channel. Returns a request object. Call with a dot, not a colon (DiscordBot.method(...)), because argument 1 is the first real argument.
- `DiscordBot:channelGet(channelID)` → `any` — Fetches a channel. Returns a request object. Call with a dot, not a colon (DiscordBot.method(...)), because argument 1 is the first real argument.
- `DiscordBot:guildGetChannels(guildID)` → `any` — Fetches all channels of a guild. Returns a request object. Call with a dot, not a colon (DiscordBot.method(...)), because argument 1 is the first real argument.
- `DiscordBot:messagePin(messageID, channelID)` → `any` — Pins a message. Returns a request object. Call with a dot, not a colon (DiscordBot.method(...)), because argument 1 is the first real argument.
- `DiscordBot:messageUnpin(messageID, channelID)` → `any` — Unpins a message. Returns a request object. Call with a dot, not a colon (DiscordBot.method(...)), because argument 1 is the first real argument.
- `DiscordBot:messageAddReaction(messageID, channelID, emoji)` → `any` — Adds a reaction to a message. Returns a request object. Call with a dot, not a colon (DiscordBot.method(...)), because argument 1 is the first real argument.

---

## Appendix A: FormatDate (modul siap pakai)

Simpan sebagai modul lalu `local FormatDate = require("FormatDate")`. Opsi `buildchecktime(option, lang)`: `now, day, date, month, year, full, moon, calendar, progress`; lang `"ID"` (default) atau `"EN"`. Zona GMT+7 (WIB).

```lua
-- ==========================================================
-- Modul Format Date (Disempurnakan untuk GTPS Sandbox)
-- ==========================================================
local FormatDate = {}

local GMT_OFFSET = 7
local ZONE = "GMT+7 (WIB)"

local DAYS_ID = {"Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"}
local DAYS_EN = {"Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"}

local MONTHS_ID = {"Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"}
local MONTHS_EN = {"January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"}

local MOON_NAMES = {
    "Tekhi (New Moon)", "Pesh-Iah (Waxing Crescent)", "Denit (First Quarter)", "Aakh (Waxing Gibbous)", 
    "Uzat (Full Moon)", "Khnem (Waning Gibbous)", "Denit-Sen (Last Quarter)", "Seb-Iah (Waning Crescent)"
}
local MOON_EMOJI = {"🌑", "🌒", "🌓", "🌔", "🌕", "🌖", "🌗", "🌘"}

-- Mengecek tahun kabisat
local function isLeap(y)
    return (y % 4 == 0 and y % 100 ~= 0) or (y % 400 == 0)
end

-- Menghitung waktu manual karena os.date() tidak tersedia di sandbox
local function getDateTime()
    local ts = os.time() + (GMT_OFFSET * 3600)
    local totalDays = math.floor(ts / 86400)
    local secOfDay = ts % 86400
    
    -- 1 Jan 1970 adalah Kamis (indeks 5 jika Minggu = 1)
    local dow = (totalDays + 4) % 7 + 1 

    local days = totalDays
    local year = 1970
    while true do
        local yd = isLeap(year) and 366 or 365
        if days < yd then break end
        days = days - yd
        year = year + 1
    end

    local dayOfYear = days + 1
    local yearDays = isLeap(year) and 366 or 365
    local mdays = {31, isLeap(year) and 29 or 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31}

    local month, day = 1, dayOfYear
    for i = 1, 12 do
        if day > mdays[i] then
            day = day - mdays[i]
            month = i + 1
        else
            break
        end
    end

    return {
        year = year,
        month = month,
        day = day,
        dow = dow,
        dayOfYear = dayOfYear,
        yearDays = yearDays,
        daysInMonth = mdays[month],
        hour = math.floor(secOfDay / 3600),
        min = math.floor((secOfDay % 3600) / 60),
        sec = secOfDay % 60,
        progressMonth = (day / mdays[month]) * 100,
        progressYear = (dayOfYear / yearDays) * 100,
    }
end

-- Menghitung fase bulan berdasarkan waktu saat ini
local function getMoon()
    local synodic = 29.530588853
    local age = ((os.time() - 947182440) / 86400) % synodic
    local idx = (math.floor((age / synodic) * 8 + 0.5) % 8) + 1
    return idx, age
end

-- Membuat progress bar ASCII
local function progressBar(pct, len)
    len = len or 15 -- Default panjang bar 15 karakter
    local filled = math.floor((pct / 100) * len)
    if filled > len then filled = len end
    if filled < 0 then filled = 0 end
    return "[" .. string.rep("█", filled) .. string.rep("░", len - filled) .. "]"
end

-- Membuat tampilan kalender ASCII bulanan (Perbaikan kalkulasi array)
local function buildCalendar(d)
    local lines = {"Su Mo Tu We Th Fr Sa"}
    local firstDow = (d.dow - (d.day % 7) + 8) % 7
    if firstDow == 0 then firstDow = 7 end

    local row = string.rep("   ", firstDow - 1)
    for n = 1, d.daysInMonth do
        row = row .. string.format("%2d%s", n, n == d.day and "*" or " ")
        if (firstDow - 1 + n) % 7 == 0 then
            table.insert(lines, row)
            row = ""
        end
    end
    if row ~= "" then table.insert(lines, row) end
    return table.concat(lines, "\n")
end

--- Fungsi Utama yang bisa dipanggil dari luar
--- option: "now", "day", "date", "month", "year", "full", "moon", "calendar", "progress"
--- lang: "ID" atau "EN" (Opsional, default ID)
function FormatDate.buildchecktime(option, lang)
    local d = getDateTime()
    local l_day = (lang == "EN") and DAYS_EN or DAYS_ID
    local l_month = (lang == "EN") and MONTHS_EN or MONTHS_ID

    if option == "now" then
        return string.format("%02d:%02d:%02d %s", d.hour, d.min, d.sec, ZONE)
    elseif option == "day" then
        return l_day[d.dow]
    elseif option == "date" then
        return string.format("%02d %s %04d", d.day, l_month[d.month], d.year)
    elseif option == "month" then
        return l_month[d.month]
    elseif option == "year" then
        return tostring(d.year)
    elseif option == "full" then
        return string.format("%s, %02d %s %04d %02d:%02d:%02d %s", l_day[d.dow], d.day, l_month[d.month], d.year, d.hour, d.min, d.sec, ZONE)
    elseif option == "moon" then
        local idx, _ = getMoon()
        return string.format("%s %s", MOON_EMOJI[idx], MOON_NAMES[idx])
    elseif option == "calendar" then
        return string.format("Calendar %s %d:\n%s", l_month[d.month], d.year, buildCalendar(d))
    elseif option == "progress" then
        return string.format("Month Progress: %s %.1f%%\nYear Progress:  %s %.1f%%", 
            progressBar(d.progressMonth, 15), d.progressMonth, 
            progressBar(d.progressYear, 15), d.progressYear)
    else
        return nil
    end
end

-- Return sebagai modul agar bisa diakses global
return FormatDate
```

## Appendix B: Roles & Titles

```lua
Roles = {
    ROLE_NONE = 0,
    ROLE_VIP = 1,
    ROLE_SUPER_VIP = 2,
    ROLE_MODERATOR = 3,
    ROLE_ADMIN = 4,
    ROLE_COMMUNITY_MANAGER = 5,
    ROLE_CREATOR = 6,
    ROLE_GOD = 7,
    ROLE_DEVELOPER = 51
}

Titles = {
    BLUE_NAME    = 2,
    MENTOR       = 4,
    G4G          = 6,
    DR           = 9,
    PARTY_ANIMAL = 10,
    VERIFIED     = 11,
    OF_LEGENDS   = 12,
    TIKTOK       = 13,
    IMMORTAL     = 14,
    -- Custom Titles
    OWNER        = 20,
}
```

## Appendix C: Audio

Contoh pakai (efek suara saat masuk world):
```lua
onPlayerEnterWorldCallback(function(world, player)
    player:playAudio("transform.wav")
end)
```

**WAV (efek suara)** — 227 file:

achievement.wav, aibellharp.wav, airy01.wav, airy02.wav, airy03.wav, already_used.wav, arrow_thwip.wav, baa.wav, baabaa.wav, babycry.wav, balloon.wav, barf.wav, beep.wav, belch1.wav, belch2.wav, belch3.wav, belch4.wav, bell.wav, bigboom.wav, bird3.wav, bleep_fail.wav, blip_lock.wav, bloop.wav, blorb.wav, boo_death.wav, boo_evil_laugh.wav, boo_ghost_be_gone.wav, boo_ghost_trap.wav, boo_pke_warning_light.wav, boo_power_node.wav, boo_proton_glove.wav, boom.wav, bubble_boil.wav, burn.wav, buster.wav, cant_place_tile.wav, cash_register.wav, centaurlegs.wav, ch_slash.wav, ch_start.wav, change_clothes.wav, chicken.wav, choir.wav, chorizobark.wav, clatter.wav, clatter2.wav, click.wav, click_8bit.wav, coin_flip.wav, cracker_bang.wav, cracker_bang_2.wav, cumbia_horns.wav, DiscoFever.wav, death_metal_radio.wav, dialog_cancel.wav, dialog_close.wav, dialog_confirm.wav, dialog_open.wav, disco_head.wav, donthitme.wav, door_open.wav, door_shut.wav, double_chance.wav, droar.wav, drumloop.wav, dry_tick.wav, eat.wav, engine.wav, explode.wav, fart5.wav, fart6.wav, fight_loop.wav, fire.wav, fire_pop.wav, fireball.wav, firework1.wav, firework2.wav, flame_go.wav, forcefield.wav, fr1.wav, fr2.wav, fr3.wav, fr4.wav, fr5.wav, fr6.wav, freeze.wav, friend_beep.wav, friend_logon.wav, galac_mini.wav, gate_close.wav, gate_open.wav, gauntlet_death.wav, gauntlet_spawn.wav, gem_pickup.wav, getpoint.wav, glass_hit.wav, gobble.wav, gong.wav, goose_honk_2.wav, gulp.wav, gunshot.wav, hammer_rubble.wav, harp.wav, heart.wav, hiss2.wav, hiss3.wav, hiss4.wav, hit.wav, hub_open.wav, ionic_pulse.wav, jack_in_the_box.wav, jelly_squelch.wav, jet_engine01.wav, jet_engine02.wav, jump.wav, keypad_hit.wav, knock.wav, LightningGuitar.wav, lala_theme.wav, laser.wav, launch.wav, lb_sfx1.wav, lb_sfx2.wav, levelup.wav, levelup2.wav, lightning.wav, lil_hiss.wav, loser.wav, love_in.wav, machinegun.wav, magic.wav, male_scream.wav, metal_destroy.wav, metal_hit.wav, metalwingz.wav, mlaunch.wav, moo.wav, morty_ears.wav, msg.wav, obelisk.wav, object_collect.wav, object_spawn.wav, object_spawn2.wav, oracle.wav, ouch.wav, owooooo.wav, page_turn.wav, pay_time.wav, peep.wav, piano_nice.wav, pinata_lasso.wav, pinball.wav, plastic_ghost.wav, pop.wav, prayer_wheel.wav, punch.wav, punch_glass.wav, punch_locked.wav, punch_miss.wav, punch_organic.wav, quack.wav, race_end.wav, race_start.wav, rain_loop.wav, ratatat.wav, reality_tear.wav, realitytear.wav, repair.wav, rock_destroy.wav, rock_hit.wav, romanticjazz.wav, scream.wav, secret.wav, sheep_machine_gun2.wav, shotgun.wav, shower.wav, siren.wav, sizzle.wav, slashquick.wav, slot_lose.wav, slot_start.wav, slot_win.wav, snd037.wav, spark.wav, spell1.wav, splash.wav, splat.wav, spray.wav, squirt.wav, squish.wav, squish_undo.wav, startopia_jump_thruster.wav, startopia_jump_thruster_hover.wav, startopia_tool_droid.wav, success.wav, sungate.wav, switch.wav, switch2.wav, swoosh.wav, TechnoBeatbox.wav, teleport.wav, terraform.wav, thanksgiving.wav, thousandSlash.wav, thunderclap.wav, thwoop.wav, tile_created.wav, tile_removed.wav, tip_start.wav, toilet_flush.wav, trampoline.wav, transform.wav, trash.wav, tree_harvest.wav, tree_plant.wav, tsktsk.wav, twinkling_lights.wav, use_lock.wav, use_lock2.wav, weird_hit.wav, wheel.wav, whistle.wav, wind_loop.wav, wing_flap.wav, wood_break.wav, wood_damage.wav, wscream.wav

**OGG (musik/loop)** — 56 file:

about_theme.ogg, bagpipes.ogg, bar_music.ogg, battle_theme_loop.ogg, blenderbop.ogg, boombox.ogg, campfire.ogg, choir2.ogg, conga_bongos.ogg, cumbia.ogg, dabstep.ogg, death_metal_audio.ogg, digital_rain.ogg, disco.ogg, disco_head.ogg, doctor.ogg, funtime.ogg, get_ready.ogg, globe_music.ogg, harmonipan2022.ogg, hula.ogg, jazz_loop.ogg, jinglebellsmusicbox.ogg, loonysong.ogg, loop_disco.ogg, loopport_dubstep.ogg, love_birds.ogg, mex_trumpet.ogg, mooncakemelody.ogg, music_box.ogg, naughty_princess.ogg, old_timey.ogg, PineappleDisco2022.ogg, paddys_day_loop.ogg, panflutemelody.ogg, party.ogg, pineapple_record_player.ogg, scary1.ogg, signal_jammer.ogg, spooky_organ.ogg, spooky_tiki.ogg, startopia_galactic_nexus_theme.ogg, startopia_theme.ogg, suspended.ogg, theme.ogg, theme3.ogg, theme4.ogg, thriller.ogg, tropic.ogg, tsirhc.ogg, unspeakable.ogg, upbeat.ogg, western.ogg, windchimes.ogg, ykoops.ogg, you_row.ogg

## Appendix D: Punch IDs

- `0` = Punch
- `1` = Cyclopean Visor
- `2` = Heart Bow
- `3` = Tommy Gun
- `4` = Elvish Longbow
- `5` = Saw-off Shotgun
- `6` = Dragon Hand
- `7` = Reanimator Remote
- `8` = Death Ray
- `9` = Six-shooter
- `10` = Focused Eyes
- `11` = Ice Dragon Hand
- `12` = Pet Laser
- `13` = Atomic Shadow Scythe
- `14` = Pet Leprechaun
- `15` = Battle Trout
- `16` = Fiesta Dragon
- `17` = Squirt Gun
- `18` = Keytar
- `19` = Flamethrower
- `20` = Legendbot -009
- `21` = Dragon of Legend
- `22` = Zeus s Lightning Bolt
- `23` = Violet Protodrake Leash
- `24` = Ring of Force
- `25` = Ice Calf Leash
- `26` = Magnifying Glass Leash
- `27` = Cursed Rod
- `28` = Ecto Flamethrower
- `29` = Carrot Sword
- `30` = Claw Glove
- `31` = Unicorn Bracelet
- `32` = Black Crystal Dragon
- `33` = Mighty Snow Rod
- `34` = Teeny Tank
- `35` = Crystal Glaive
- `36` = Heavenly Scythe
- `37` = Heartbreaker Hammer
- `38` = Diamond Dragon
- `39` = Burning Eyes
- `40` = Diamond Horns
- `41` = Marshmallow Basket
- `42` = Flame Scythe
- `43` = Legendary Katana
- `44` = Electric Bow
- `45` = Pineapple Launcher
- `46` = Demonic Arm
- `47` = The Gungnir
- `48` = Pineapples
- `49` = Poseidon s Trident
- `50` = Wizard Staff
- `51` = BLYoshi s Free Dirt
- `52` = Football
- `53` = Tenis Ball
- `54` = Baseball
- `55` = Basketball
- `56` = Green Flame
- `57` = Fire Hose
- `58` = Soul Orb
- `59` = Strawberry Slime
- `60` = Axe of Winter
- `61` = Snowman
- `62` = Green T-Shirt Launcher
- `63` = Black T-Shirt Launcher
- `64` = Party Blaster
- `65` = Serpent Staff
- `66` = Spring Bouquet
- `67` = Lollipop
- `68` = Toy Lock-Bot
- `69` = Neutron Gun
- `70` = Claw Scratch
- `71` = Solsascarf
- `72` = Skull Launcher
- `73` = AK-8087
- `74` = Fiesta Hand
- `75` = Diamond Horn
- `76` = Adventurer s Whip
- `77` = Burning Hands
- `78` = Balloon Launcher
- `79` = (UNKNOWN)
- `80` = Rayman s Fist
- Notable Punch IDs (Not Complete):
- `665` = Crystal Infused Sword
- `90` = Apocalypse Scythe
- `650` = Unknown
- 690 -
- `692` = Swordfish
- `695` = Mystic Fox
- `387` = Gungnir
- `872` = Sonic Buster Sword
- `705` = Jade Hat
- `715` = Pegasus Spear
- `717` = Blue Thingy
- `725` = Green Scimitar
- `729` = Beowulf Sword
- `730` = Sonic Katana

## Appendix E: Playmod IDs

- `-1000` = Chat Cooldown
- `-1100` = Envious
- `-1001` = Daily Reward Cooldown
- `0` = Silenced
- `-1` = Ninja Stealth
- `-3` = Ghost in the shell
- `-4` = (tanpa nama di sumber)
- `-7` = (tanpa nama di sumber)
- `-8` = (tanpa nama di sumber)
- `-9` = Slimed!
- `-10` = Silenced
- `-11` = (tanpa nama di sumber)
- `-13` = Egged!
- `-15` = Megaphone!
- `-16` = (tanpa nama di sumber)
- `-17` = Soaked!
- `-18` = Rock
- `-19` = WinterFest Crown!
- `-20` = WinterFest Crown!
- `-21` = WinterFest Crown!
- `-22` = WinterFest Crown!
- `-23` = Lucky in Love
- `-24` = In The Spotlight
- `-25` = Irradiated
- `-26` = No Locks
- `-30` = Feelin' Blue
- `-31` = Placing Ban
- `-32` = Breaking Ban
- `-33` = Mind Control!
- `-35` = 1 Hit
- `-36` = 1 Hit Cooldown
- `-37` = Gem Rain
- `-38` = Gem Rain Cooldown
- `-39` = Super-Duper!
- `-42` = (tanpa nama di sumber)
- `-43` = Recently Name-Changed
- `-44` = Recovering
- `-45` = Malpractice
- `-46` = Calm Nerves
- `-47` = Food: Spicey Skills
- `-48` = Food: Surgery XP
- `-49` = Malady: Lupus!
- `-50` = Malady: Chaos Infection!
- `-51` = Malady: Fatty Liver!
- `-52` = Malady: Moldy Guts!
- `-53` = Malady: Ecto Bones!
- `-54` = Malady: Brainworms!
- `-55` = Malady: Broken Heart!
- `-56` = Malady: Chicken Feet!
- `-57` = Malady: Grumbleteeth!
- `-58` = Malady: Gem Cuts!
- `-59` = Malady: Torn Punching Muscle!
- `-60` = (tanpa nama di sumber)
- `-61` = (tanpa nama di sumber)
- `-62` = (tanpa nama di sumber)
- `-63` = (tanpa nama di sumber)
- `-65` = Lucky!
- `-66` = Golden Luck!
- `-67` = Black Luck!
- `-68` = Tired Basket!
- `-69` = (tanpa nama di sumber)
- `-70` = Coin Cooldown
- `-71` = (tanpa nama di sumber)
- `-72` = (tanpa nama di sumber)
- `-73` = (tanpa nama di sumber)
- `-75` = Ban
- `-76` = Ninja Stealth
- `-78` = High-Jump: Sprite
- `-79` = Low-Jump: Sprite
- `-80` = Double-Jump: Sprite
- `-81` = Frozen
- `-82` = (tanpa nama di sumber)
- `-83` = Time Skip Cooldown
- `-84` = Caffeinated
- `-87` = Saucy!
- `-88` = Food: Extra XP
- `-89` = Energy Ball: Tier 1
- `-90` = Energy Ball: Tier 2
- `-91` = Energy Ball: Tier 3
- `-92` = Energy Ball: Tier 4
- `-93` = Curse
- `-94` = Food: Breaking Gems
- `-96` = Transmutation Test!
- `-97` = Cheat Active: Autofarm Ĝ
- `-98` = Cheat Active: Auto-BFG Ĝ
- `-99` = Cheat Active: Auto-Spam Ĝ
- `-100` = Cheat Active: Auto-Pull Ĝ
- `-101` = Cheat Active: Auto-Plant Ĝ
- `-102` = Cheat Active: Auto-Fish Ĝ
- `-103` = Cheat Active: Antibounce Ĝ
- `-104` = Cheat Active: Mod Fly Ĝ
- `-105` = Cheat Active: Super Speed Ĝ
- `-106` = Cheat Active: Gravity Ĝ
- `-107` = Cheat Active: Fast Drop Ĝ
- `-108` = Cheat Active: Fast Trash Ĝ
- `-109` = Cheat Active: No-Gem-Drop Ĝ
- `-110` = Spikeproof
- `-111` = Cheater Role Ĝ
- `-112` = Cheat Active: No-Particles Ĝ
- `-113` = Cheat Active: Lock-Autofarm Ĝ
- `-114` = Infected
- `-115` = g-Virus Immunity
- `-116` = Floating!
- `-117` = Food: Sparkling Gems
- `-118` = Food: Triple XP
- `-119` = Trawlerman's Friend
- `-120` = Food: Fishing Skill
- `-121` = Glorious
- `-500` = Ninja Warp
- `-501` = Super Rayman
- `-502` = Ghost Command
- `-503` = Antighost

## Appendix F: Warna tombol in-game (value | nama)

Kode warna tombol in-game (angka desimal). Di sumber beberapa nilai yang sama punya nama berbeda; dibiarkan apa adanya.

`16711680` Pure Red; `16711935` Hot Magenta / Fuchsia; `16729344` Bright Red; `14423100` Crimson; `13369344` Dark Red; `16744703` Light Pink; `16761035` Hot Pink; `15597568` Deep Pink; `13938487` Medium Violet Red; `16032864` Rose; `16753920` Orange; `16744192` Dark Orange; `16729344` Orange Red; `13959039` Coral; `16766720` Gold; `14329120` Goldenrod; `11119017` Dark Goldenrod; `9127187` Peru / Brown Orange; `9127187` Chocolate; `6697728` Saddle Brown; `9127187` Sienna; `8087790` Burlywood; `13882323` Tan; `16032864` Sandy Brown; `16776960` Pure Yellow; `16113331` Khaki; `15787699` Light Goldenrod; `16777184` Light Yellow; `16437065` Lemon Chiffon; `16119260` Pale Goldenrod; `13434880` Olive; `11529966` Dark Khaki; `80543231` GT Gold / Yellow (preset lama); `65280` Pure Green; `32768` Green; `2263842` Lime Green; `3050327` Medium Spring Green; `3978097` Spring Green; `49151` Chartreuse; `8388352` Lawn Green; `100043231` GT Green (preset lama); `2263842` Medium Sea Green; `3050327` Sea Green; `5737262` Light Sea Green; `35723` Dark Cyan / Teal; `3447003` GT Teal (preset lama); `64154` Medium Aquamarine; `2142890` Aquamarine; `9498256` Pale Green; `10025880` Light Green; `14423100` Yellow Green; `3329330` Olive Drab; `65535` Pure Cyan / Aqua; `65535` Cyan; `35723` Dark Cyan; `6266528` Turquoise; `4251856` Medium Turquoise; `11591910` Pale Turquoise; `52945` Light Sea Green; `2003199` Deep Sky Blue; `49151` Dodger Blue; `255` Pure Blue; `255` Blue; `8900331` Medium Blue; `139` Dark Blue; `4915330` Navy; `9699539` Midnight Blue; `11591910` Light Blue; `11393254` Powder Blue; `9419919` Light Steel Blue; `4286945` Steel Blue; `8900331` Royal Blue; `5793266` GT Blue (preset lama); `16711935` Magenta; `14381203` Medium Orchid; `14524637` Medium Purple; `9662683` Blue Violet; `9055202` Dark Violet; `8388736` Purple; `9109643` Dark Magenta; `14381203` Orchid; `15631086` Plum; `16751052` Violet; `13828244` Thistle; `10066329` GT Purple Gray (preset lama); `12632256` Light Purple / Grayish; `16777215` Pure White; `16119285` Snow; `16316671` Ghost White; `16119260` White Smoke; `15658734` Gainsboro; `14737632` Light Gray; `12632256` Silver; `11184810` Dark Gray; `8421504` Gray; `6908265` Dim Gray; `4473924` Dark Slate Gray; `0` Black; `3355443` Almost Black; `5592405` Charcoal; `16711935` Neon Magenta; `65280` Neon Green; `65535` Neon Cyan; `16776960` Neon Yellow; `16711680` Neon Red; `255` Neon Blue; `16744703` Neon Pink; `8388352` Neon Lime; `49151` Neon Sky; `14381203` Neon Purple; `16761035` Soft Pink; `16764159` Soft Peach; `16777113` Soft Yellow; `14423100` Soft Green; `11591910` Soft Blue; `15631086` Soft Purple; `16766720` Soft Gold; `16032864` Soft Coral; `14737632` Soft Gray; `9419919` Soft Steel

## Appendix G: Pola & konvensi dari contoh script

Dirangkum dari script bawaan GTPSCloud dan script buatan sendiri (kode lengkap di `GTPSCloud_Examples.md`).

**Struktur umum**
- Awali dengan `print("(Loaded) NamaScript for GrowSoft")`.
- Command: `registerLuaCommand({command=, roleRequired=, description=})` (hanya untuk daftar help/role), lalu tangani di `onPlayerCommandCallback(function(world, player, fullCommand)`. Pecah dengan `fullCommand:match("^(%S+)%s*(.*)")` jadi `command, args`. Return `true` jika command ditangani, `false` jika bukan miliknya.
- Cek role: `player:hasRole(roleID)`. Jangan andalkan global `Roles`: script lain (misalnya Buy) menimpanya, jadi buat tabel role **local** di tiap script.
- `pcall` tidak selalu ada di semua build, jadi dipakai wrapper: `local function tryCall(fn, ...) if pcall then return pcall(fn, ...) end return true, fn(...) end`.

**Dialog**
- Kirim dengan `player:onDialogRequest(text)`. Baris dipisah `\n`, diakhiri `end_dialog|namaDialog|||` lalu `add_quick_exit|`.
- Callback `onPlayerDialogCallback(function(world, player, data)`: `data["dialog_name"]` = nama dialog, `data["buttonClicked"]` = tombol yang ditekan, field input dibaca lewat nama field-nya (`add_text_input|searchFixedName|...` → `data["searchFixedName"]`), `embed_data|kunci|nilai` kembali sebagai `data["kunci"]`. Return `true` jika ditangani.
- Elemen yang dipakai di contoh: `add_label_with_icon`, `add_smalltext`, `add_textbox`, `add_spacer|small|`, `add_text_input`, `add_button|nama|Label|no_flags|0|0|`, `add_custom_button`, `add_custom_break`, `add_checkicon`, `add_searchable_item_list`, `add_progress_bar`, `set_default_color|\`o`.
- Data dialog berasal dari client: validasi ulang (role, jumlah, item) di sisi server sebelum memberi item.
- Bersihkan input pemain sebelum ditaruh ke dialog: `text:gsub("[\`|%c]", "")`.

**Item, gems, data**
- Tambah item: `player:changeItem(id, n, 0) or player:changeItem(id, n, 1)` (0 = inventory, 1 = backpack, dicoba berurutan).
- `player:addGems(gems, instantSet, progressQuests)`, `player:removeGems(...)` mengembalikan `false` kalau gems kurang.
- Simpan data script: `saveDataToServer(key, table)` / `loadDataFromServer(key)`. Setelah mengubah data pemain (termasuk offline), panggil `savePlayer(player)`.
- Cari pemain online/offline: `getPlayer(userID)`, `getPlayerByName(name)` (hasilnya table), fallback `getAllPlayers()`.
- Ban/unban: unban = `player:removeMod(-75)` (playmod Ban, ID -75) lalu `savePlayer`. `Player:ban` memakai durasi dalam **detik**; `ban_device`/`ban_ip` harus `1` atau `0`, bukan boolean.
- Session per pemain: simpan di table berkunci `player:getUserID()`, hapus di `onPlayerDisconnectCallback`.

**Warna teks in-game:** kode diawali backtick lalu satu karakter (contoh yang dipakai: `` `w ``, `` `o ``, `` `2 ``, `` `4 ``, `` `6 ``, `` `9 ``, `` `$ ``), dan dua backtick berurutan (` `` `) dipakai untuk mengembalikan warna. Arti tiap warna tidak dijelaskan di file sumber.

**Discord**
- `onDiscordMessageCreateCallback(function(event)`: `event:isBot()`, `event:getContent()`, `event:getChannelID()`, `event:getAuthorID()`.
- Kirim embed: `DiscordBot.messageCreate(channelID, content, nil, 0, 0, {title=, description=, color=})`. Juga ada `DiscordBot.messageEdit`, `messageDelete`, `guildMemberAddRole`, `guildMemberRemoveRole`.
- Pola dispatcher: tabel `COMMANDS` (name, category, usage, desc) + tabel `handlers[name] = function(event, args, rest)`, dibungkus `tryCall` supaya error tidak mematikan bot. Tombol: `onDiscordButtonClickCallback` (`event:getCustomID()`), form: `onDiscordFormSubmitCallback` (`event:getValue(...)`).
- Emoji kustom tidak diterima di tombol, hanya unicode.

## Appendix H: Enum dari script Player Profile

```lua
ProfileCat = {
    INFO_MENU = 0,
    LEVEL_UP_MENU = 1,
    SKILLS_MENU = 2,
    QUESTS_MENU = 3,
    BADGES_MENU = 4,
    CHEATS_MENU = 5,
    LOCKED_WORLDS_MENU = 6
}

PlayerStats = {
    PlacedBlocks = 0,
    HarvestedTrees = 1,
    SmashedBlocks = 2,
    GemsSpent = 3,
    ItemsDisposed = 4,
    ConsumablesUsed = 5,
    ProviderCollected = 6,
    MixedItems = 7,
    FishRevived = 8,
    StarshipFall = 9,
    GhostsCaptured = 10,
    MindGhostsCaptured = 11,
    AnomalizersBroken = 12,
    AnomHammerBroken = 13,
    AnomScytheBroken = 14,
    AnomBonesawBroken = 15,
    AnomAnomarodBroken = 16,
    AnomTrowelBroken = 17,
    AnomCultivatorBroken = 18,
    AnomScannerBroken = 19,
    AnomRollingPinsBroken = 20,
    SurgeriesDone = 21,
    GeigerFinds = 22,
    VillainsDefeated = 23,
    StartopianItemsFound = 24,
    FuelUsed = 25,
    FishTrained = 26,
    RoleUPItemsCrafted = 27,
    CookedItems = 28,
    FiresPutout = 29,
    AncestralUpgraded = 30,
    ChemsynthCreated = 31,
    MaladyCured = 32,
    GhostBossDefeated = 33,
    StarshipsLanded = 34,
    MagicEggsCollected = 35,
    EasterEggsFound = 36,
    UltraPinatasSmashed = 37,
    GrowganothFeed = 38,
    GrowchGifted = 39,
    RarityDonated = 40
}

PlayerClothes = {
    HAIR_ITEM = 0,
    SHIRT_ITEM = 1,
    PANTS_ITEM = 2,
    FEET_ITEM = 3,
    FACE_ITEM = 4,
    HAND_ITEM = 5,
    BACK_ITEM = 6,
    MASK_ITEM = 7,
    NECK_ITEM = 8,
    ANCES_ITEM = 9
}

PlayerSubscriptions = {
    TYPE_SUPPORTER = 0,
    TYPE_SUPER_SUPPORTER = 1,
    TYPE_YEAR_SUBSCRIPTION = 2,
    TYPE_MONTH_SUBSCRIPTION = 3,
    TYPE_GROWPASS = 4,
    TYPE_TIKTOK = 5,
    TYPE_BOOST = 6,
    TYPE_STAFF = 7
}

PlayerStatus = {
	PLAYER_ONLINE = 0,
	PLAYER_BUSY = 1,
	PLAYER_AWAY = 2
}

ServerEvents = {
    EVENT_VALENTINE = 1,
    EVENT_ECO = 2,
    EVENT_HALLOWEEN = 3,
    EVENT_NIGHT_OF_THE_COMET = 4,
    EVENT_HARVEST = 5,
    EVENT_GROW4GOOD = 6,
    EVENT_EASTER = 7,
    EVENT_ANNIVERSARY = 8
};
```
---

## Appendix I: G-API HTTP server and sandbox compatibility (2026-12-03)

Source: archived user script Discord_External_API.lua (2026-11-20), not independently verified against the current provider documentation.

- `onHTTPRequest(function(req) ... end)`: observed inbound HTTP callback. The existing script reads `req.method`, `req.path`, and `req.body`. Return a table containing `status` (HTTP code), `body` (string), and `headers` (table). Return nil for unowned routes. Header access on incoming requests is not verified.
- External route format: `https://api.gtps.cloud/g-api/{port}/{endpoint}`. AshGTPS port: 18575; public API server ID: 1475.
- `json.encode(value)` and `json.decode(value)` are used in the archived bridge; validate return types.
- `getServerPlayers()`, `getServerID()`, `getServerName()` are used by the archived bridge. Do not equate getAllPlayers() with online players; filter using Player:isOnline() if necessary.
- `onServerStopCallback` cannot guarantee notification during abrupt termination. External monitoring remains necessary.

### Required error handling for new scripts

```lua
local function tryCall(fn, ...)
    if type(fn) ~= "function" then
        return false, "Invalid function"
    end
    if type(pcall) == "function" then
        return pcall(fn, ...)
    end
    return true, fn(...)
end
```

Use tryCall instead of direct pcall throughout new scripts. The fallback is NOT protected execution; runtime errors can propagate. Validate objects, methods, arguments and return types. Never report missing metrics as zero. Do not assume xpcall exists.

### Documentation conflicts requiring runtime verification

The Utilities section uses dot notation for timer and HTTP helpers, while the timer/http class sections use colon notation. HTTP class signatures also include headers and coroutine requirements absent from the short utility entries. Preserve both archived signatures until tested; do not silently choose one as authoritative.

### Monitoring integration conventions

Use read-only /monitor/health and /monitor/status routes, separate from /bot/. Do not expose cookies, session tokens, player IPs or administrative commands. Distinguish monitor uptime from process uptime. Keep webhook credentials outside the public repository. Current official documentation could not be accessed during review; the above additions are derived from archived code, not a current provider certification.
