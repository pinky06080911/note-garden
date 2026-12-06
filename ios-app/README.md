# Music Garden iOS app preparation

This folder prepares the four **Music Explorer** games for a future iOS app. The app has its own mobile home screen and bundles the game pages locally; it does not load them from GitHub Pages. The existing website remains as it is.

## What is ready

- A Capacitor configuration with the planned app name and bundle identifier.
- A mobile-first Music Explorer launch screen.
- A build script that copies the four game pages from the website repository into the native app's web bundle.
- Commands for generating, syncing and opening the iOS project.

## What is still needed

The native Xcode project is generated on a Mac and should be committed here after it is created. App icon, launch artwork, privacy details, support contact, final bundle identifier and App Store listing details should be completed before submission. Apple reviews each app and does not guarantee approval; the app should provide a polished, useful app experience beyond a thin website wrapper.

## Create the iOS project later

On a Mac with Node.js and Xcode installed:

1. Open Terminal in this ios-app folder.
2. Run npm install.
3. Run npm run ios:add once to generate the native iOS project.
4. Run npm run ios:open to open it in Xcode.
5. In Xcode, select a development team and confirm the final bundle identifier.
6. Test on iPhone and simulator, including audio, screen safe areas, offline play and navigation back to the Music Explorer screen.
7. Commit the generated ios/ project to GitHub so it is preserved with the source.

After changing one of the web games, run npm run ios:sync to copy the latest game pages into the iOS project before building again.

## Before App Store submission

- Choose and check an available app name, bundle identifier and Apple developer team.
- Create the app record in App Store Connect, then add a signed archive from Xcode.
- Prepare the app icon, iPhone screenshots, description, age rating, privacy answers and support URL.
- Check that any audio, artwork, fonts or other assets are owned or licensed for app distribution.
- Review Apple's current App Review Guidelines, especially the minimum-functionality guidance for apps that contain web content.

An Apple Developer Program membership is needed to distribute through the App Store. A Mac with Xcode is needed to generate, sign and validate the iOS build. See the official Apple and Capacitor links below for current requirements.

## References

- [Capacitor iOS setup](https://capacitorjs.com/docs/ios)
- [Capacitor environment setup](https://capacitorjs.com/docs/getting-started/environment-setup)
- [Apple App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- [Apple Developer Program enrollment](https://developer.apple.com/help/account/membership/program-enrollment/)
