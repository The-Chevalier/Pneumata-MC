StartupEvents.modifyCreativeTab('kubejs:tab', event => {
	// Change tab icon
	event.icon = 'kubejs:unpowered_hellion_core'
	// Change display name. Technically supports formatting, but it's not recommended
	event.displayName = Text.darkRed('Pneumata Core')
})