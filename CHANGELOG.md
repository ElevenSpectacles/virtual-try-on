# Changelog

## [5.1.6](https://github.com/ElevenSpectacles/virtual-try-on/compare/v5.1.5...v5.1.6) (2026-12-11)


### Bug Fixes

* release the WebGL probe context and pin the check to WebGL ([022d4b9](https://github.com/ElevenSpectacles/virtual-try-on/commit/022d4b99326b09ed4c8eaef9fe48f46fc3808fdd))
* treat OffscreenCanvas without WebGL as unsupported ([45cea1a](https://github.com/ElevenSpectacles/virtual-try-on/commit/45cea1a0129bfddbdb523824db79a3513530d4d8))
* treat OffscreenCanvas without WebGL as unsupported ([04d930d](https://github.com/ElevenSpectacles/virtual-try-on/commit/04d930d39709adf0e730a51c0ee1d329200d453a))

## [5.1.5](https://github.com/ElevenSpectacles/virtual-try-on/compare/v5.1.4...v5.1.5) (2026-11-28)


### Documentation

* fix stale and duplicated lines in AGENTS.md ([5407824](https://github.com/ElevenSpectacles/virtual-try-on/commit/540782432545509ef4fd3eca356ac2c4f59f34a5)), closes [#167](https://github.com/ElevenSpectacles/virtual-try-on/issues/167)
* index scripts/lib/gltf-io.ts under ADR 0019 ([6d90c00](https://github.com/ElevenSpectacles/virtual-try-on/commit/6d90c00a0b0b038ead9faeaded6ed58bb974396e))


### Refactoring

* prefix the shared smoothstep helper ([dfbb6be](https://github.com/ElevenSpectacles/virtual-try-on/commit/dfbb6be473527e513284c17ade79b8fded951f36))
* share percentile, median, error message and frontal-pose helpers ([273549b](https://github.com/ElevenSpectacles/virtual-try-on/commit/273549b6e41ae69d24db09c00464491831576823)), closes [#205](https://github.com/ElevenSpectacles/virtual-try-on/issues/205)
* share the glTF loader, GLB listing and trim counts in scripts ([7e01f6b](https://github.com/ElevenSpectacles/virtual-try-on/commit/7e01f6b0ceb758e0693333a157da2ce7bd7b8c65)), closes [#205](https://github.com/ElevenSpectacles/virtual-try-on/issues/205)
* simplify card edges, turn-back, collar slots and loss resets ([bb91908](https://github.com/ElevenSpectacles/virtual-try-on/commit/bb91908c0d9caeffbd0ba27252a9f66e636586b1)), closes [#205](https://github.com/ElevenSpectacles/virtual-try-on/issues/205)
* simplify the experience composables ([dc3f5fc](https://github.com/ElevenSpectacles/virtual-try-on/commit/dc3f5fccba7b99253a39bfc4ca9eba1941dea26c))
* simplify the rendering utils ([48908c5](https://github.com/ElevenSpectacles/virtual-try-on/commit/48908c50b2dd7918dedca03cf5475f0c3f800ef7))
* simplify the scene composables ([fbf49ee](https://github.com/ElevenSpectacles/virtual-try-on/commit/fbf49ee9bba7206f58438e33f44274de9cd0ac96))
* simplify the scripts ([1837772](https://github.com/ElevenSpectacles/virtual-try-on/commit/1837772addc41d986a257165a3bfd7d95242ca76))
* simplify the top-level try-on composables ([c947873](https://github.com/ElevenSpectacles/virtual-try-on/commit/c9478734172af460c03c853d13d31dca118db75c))
* simplify the tracking and fit utils ([14ff932](https://github.com/ElevenSpectacles/virtual-try-on/commit/14ff932b32cb593318196809b2935c4aafa23358))
* simplify the two components ([a4e24ca](https://github.com/ElevenSpectacles/virtual-try-on/commit/a4e24cad9775593c31f53f7b6ee11ea9261bf8eb))
* small cleanups in calibration, metric scale and lighting utils ([87e4105](https://github.com/ElevenSpectacles/virtual-try-on/commit/87e4105b270bf046109184f8c2028f2ba7620dca)), closes [#205](https://github.com/ElevenSpectacles/virtual-try-on/issues/205)

## [5.1.4](https://github.com/ElevenSpectacles/virtual-try-on/compare/v5.1.3...v5.1.4) (2026-11-27)


### Bug Fixes

* measure the ideal fit ratio against calibrated frame widths ([d7f2680](https://github.com/ElevenSpectacles/virtual-try-on/commit/d7f2680428663a3f615a2bab2bbc3841317ee932)), closes [#156](https://github.com/ElevenSpectacles/virtual-try-on/issues/156)
* stop stepping down tiers that hold 30 fps ([fbf75c1](https://github.com/ElevenSpectacles/virtual-try-on/commit/fbf75c10e81dde9db799f770a102bb100f9a45b9)), closes [#147](https://github.com/ElevenSpectacles/virtual-try-on/issues/147)

## [5.1.3](https://github.com/ElevenSpectacles/virtual-try-on/compare/v5.1.2...v5.1.3) (2026-11-26)


### Refactoring

* enforce values that were synchronised by hand ([5bfa603](https://github.com/ElevenSpectacles/virtual-try-on/commit/5bfa603ae05d1f280ec42c3a6dbc165b9460c0d5)), closes [#152](https://github.com/ElevenSpectacles/virtual-try-on/issues/152)
* give frame material patches a single owner ([f297477](https://github.com/ElevenSpectacles/virtual-try-on/commit/f2974777e95d663948974d88ee17f6ddc0baaa8e)), closes [#150](https://github.com/ElevenSpectacles/virtual-try-on/issues/150)
* remove implicit setup, watcher and light ordering ([0c6f67a](https://github.com/ElevenSpectacles/virtual-try-on/commit/0c6f67ad184e0459ea6f52ba87373c41ee893cac)), closes [#151](https://github.com/ElevenSpectacles/virtual-try-on/issues/151)

## [5.1.2](https://github.com/ElevenSpectacles/virtual-try-on/compare/v5.1.1...v5.1.2) (2026-11-26)


### Bug Fixes

* scale landmark depth with the object-fit cover window ([12231de](https://github.com/ElevenSpectacles/virtual-try-on/commit/12231de5398f45843be854bafa73f16fd06434e3)), closes [#144](https://github.com/ElevenSpectacles/virtual-try-on/issues/144)

## [5.1.1](https://github.com/ElevenSpectacles/virtual-try-on/compare/v5.1.0...v5.1.1) (2026-11-26)


### Bug Fixes

* compensate face widths for the real head rotation ([dd36764](https://github.com/ElevenSpectacles/virtual-try-on/commit/dd36764f331a9def859146704988ff753ef3f0e3)), closes [#143](https://github.com/ElevenSpectacles/virtual-try-on/issues/143)
* keep the head rotation in YXZ order end to end ([edc3af2](https://github.com/ElevenSpectacles/virtual-try-on/commit/edc3af224c32b954ddd84c493b0c95800ffe6af8)), closes [#142](https://github.com/ElevenSpectacles/virtual-try-on/issues/142)

## [5.1.0](https://github.com/ElevenSpectacles/virtual-try-on/compare/v5.0.4...v5.1.0) (2026-11-25)


### Features

* expose modelLoaded and wait on readiness signals in e2e ([d5cbb95](https://github.com/ElevenSpectacles/virtual-try-on/commit/d5cbb95d3696c00b1f87d07dce92f3a53e02a363))
* expose modelLoaded and wait on readiness signals in e2e ([c7be22f](https://github.com/ElevenSpectacles/virtual-try-on/commit/c7be22f6a49e9071c17f9571a0efbf039e4221e7)), closes [#154](https://github.com/ElevenSpectacles/virtual-try-on/issues/154)


### Bug Fixes

* pin the default HDR to a jsDelivr commit and npm in the publish job ([7ea022a](https://github.com/ElevenSpectacles/virtual-try-on/commit/7ea022ac11e302a56934aadfdd53b410220c1c7b))
* pin the default HDR to a jsDelivr commit and npm in the publish job ([84d79f4](https://github.com/ElevenSpectacles/virtual-try-on/commit/84d79f492b3b88d27082e1db9f7103ca9de5815c)), closes [#158](https://github.com/ElevenSpectacles/virtual-try-on/issues/158) [#159](https://github.com/ElevenSpectacles/virtual-try-on/issues/159)
* report observer and calibration-load failures ([50127aa](https://github.com/ElevenSpectacles/virtual-try-on/commit/50127aaea1d2d0fa6b2f296332ac0e2af4e1269a))
* report observer and calibration-load failures ([3234648](https://github.com/ElevenSpectacles/virtual-try-on/commit/3234648fedacb1c025ceb686a4b64a36c3ec61b9)), closes [#149](https://github.com/ElevenSpectacles/virtual-try-on/issues/149)
* surface a refused video.play() and let start() retry it ([479cdd7](https://github.com/ElevenSpectacles/virtual-try-on/commit/479cdd7421d3829d2647092031e3f2ea0bfc9536))
* surface a refused video.play() and let start() retry it ([7629c6f](https://github.com/ElevenSpectacles/virtual-try-on/commit/7629c6fbdc4bb7e1817bf2c65b670d6d21d144f8)), closes [#148](https://github.com/ElevenSpectacles/virtual-try-on/issues/148)

## [5.0.4](https://github.com/ElevenSpectacles/virtual-try-on/compare/v5.0.3...v5.0.4) (2026-11-23)


### Bug Fixes

* pass an OffscreenCanvas to MediaPipe so iOS non-Safari browsers load ([3459276](https://github.com/ElevenSpectacles/virtual-try-on/commit/3459276987f8f3243214d50bb597c932951436f0))

## [5.0.3](https://github.com/ElevenSpectacles/virtual-try-on/compare/v5.0.2...v5.0.3) (2026-11-23)


### Bug Fixes

* stop inflating measured frame size by 12% ([cd9f8a1](https://github.com/ElevenSpectacles/virtual-try-on/commit/cd9f8a1cb4b83db4950b64afde58439fdcf87235))
* stop inflating measured frame size by 12% ([1dafa96](https://github.com/ElevenSpectacles/virtual-try-on/commit/1dafa96266be7aa3808f199a8aa0c3dbd8618131)), closes [#145](https://github.com/ElevenSpectacles/virtual-try-on/issues/145)

## [5.0.2](https://github.com/ElevenSpectacles/virtual-try-on/compare/v5.0.1...v5.0.2) (2026-11-20)


### Bug Fixes

* **lens:** a calibration tint is the colour shown ([7ddf75d](https://github.com/ElevenSpectacles/virtual-try-on/commit/7ddf75d59e9de3335c676e1302b69ccce2fa9e7a))
* **lens:** gradient lenses fade in optical density ([4bc9908](https://github.com/ElevenSpectacles/virtual-try-on/commit/4bc990877f79795b12363c2e1e67890e113502cd))
* **lens:** gradient lenses fade in optical density; calibration tint is the colour shown ([0703c97](https://github.com/ElevenSpectacles/virtual-try-on/commit/0703c97b6e43780ea27cd72b3573d2e11fb8cdba))


### Documentation

* asset audit — all frames are titanium; four colourways render as chrome ([f5f947b](https://github.com/ElevenSpectacles/virtual-try-on/commit/f5f947b464eb0b026a0aafba18151b9427fdfda8))
* asset audit — frame colours match the CMS; the open question is the finish ([85b4a06](https://github.com/ElevenSpectacles/virtual-try-on/commit/85b4a0694419fdfbf11f14d04abaf88486aa5884))
* asset audit — frame finish confirmed as authored ([5eaa5a2](https://github.com/ElevenSpectacles/virtual-try-on/commit/5eaa5a2ad63d84076b7fb9559cdbc18e92ab6762))
* asset audit — lens transmittance and calibration measured from product photos ([1ccc226](https://github.com/ElevenSpectacles/virtual-try-on/commit/1ccc226cc162e26f4c9a742a90734dcfab390acc))
* audit catalog GLBs for colour and material realism ([fcf3c39](https://github.com/ElevenSpectacles/virtual-try-on/commit/fcf3c3918a5c2f42b6131a83fad5a55a232e771a))
* fix audit findings numbering ([84aab2f](https://github.com/ElevenSpectacles/virtual-try-on/commit/84aab2fe053135411bee38a0c13f397d5a62eac7))
* fix audit recommendation numbering ([5aebda0](https://github.com/ElevenSpectacles/virtual-try-on/commit/5aebda0518ef6f4a8a8f5f045a15c08ec70d0276))
* README — getting true colours, full model-lint list ([dfc879a](https://github.com/ElevenSpectacles/virtual-try-on/commit/dfc879ae75524d190f3c2a75e5538b9283b82c17))

## [5.0.1](https://github.com/ElevenSpectacles/virtual-try-on/compare/v5.0.0...v5.0.1) (2026-10-25)


### Bug Fixes

* lenses cast no colourless contact shadow (grey patch on the cheek) ([960708c](https://github.com/ElevenSpectacles/virtual-try-on/commit/960708c323830381930ba98852ba07edea167884))
* lenses cast no colourless contact shadow (grey patch on the cheek) ([cf823d6](https://github.com/ElevenSpectacles/virtual-try-on/commit/cf823d633573ab02cbb37fe923e40bcc59b15cf5))


### Documentation

* note the nuxi prepare step for the generated agent skill ([2bc65e7](https://github.com/ElevenSpectacles/virtual-try-on/commit/2bc65e753fbce91f0a0ba0359573430bc3ded9e6))

## [5.0.0](https://github.com/ElevenSpectacles/virtual-try-on/compare/v4.8.1...v5.0.0) (2026-10-20)


### ⚠ BREAKING CHANGES

* the `frameYaw` and `templeWidth` props and the `templeWidthBoost` calibration field are removed. Delete the props; old calibration manifests keep working (the field is ignored).

### Features

* capture() snapshot of the composited try-on ([32c7328](https://github.com/ElevenSpectacles/virtual-try-on/commit/32c732849b4eb251f816e439c5d5384f7c19b72d))
* capture() snapshot of the composited try-on ([5f794bc](https://github.com/ElevenSpectacles/virtual-try-on/commit/5f794bc8c8638ea9af7982a5537610b2bbc58034)), closes [#93](https://github.com/ElevenSpectacles/virtual-try-on/issues/93)
* face measurements, face shape and catalog-wide fit ranking ([e4f5a13](https://github.com/ElevenSpectacles/virtual-try-on/commit/e4f5a1341d777624304f5d19597a794daf1bdb2f))
* face measurements, face shape and catalog-wide fit ranking ([584905b](https://github.com/ElevenSpectacles/virtual-try-on/commit/584905bc0c7a1af0bd4b37c5ea3da1aea095344a)), closes [#98](https://github.com/ElevenSpectacles/virtual-try-on/issues/98)
* freeze() / unfreeze() to compare frames on a held pose ([fdb4016](https://github.com/ElevenSpectacles/virtual-try-on/commit/fdb401600f0df29f8705849e47d3fd5f81d4549b))
* freeze() / unfreeze() to compare frames on a held pose ([9b7c2ea](https://github.com/ElevenSpectacles/virtual-try-on/commit/9b7c2eac354425d2f2d177a73a1c90b55bfdd832)), closes [#97](https://github.com/ElevenSpectacles/virtual-try-on/issues/97)
* GLB cache and neighbour prefetch for instant frame switching ([0712f63](https://github.com/ElevenSpectacles/virtual-try-on/commit/0712f63f046273f6e7304eaa7309bcc14a7a2419))
* GLB cache and neighbour prefetch for instant frame switching ([fd9b6d3](https://github.com/ElevenSpectacles/virtual-try-on/commit/fd9b6d327911935d08ddfdee7560029338a40538)), closes [#94](https://github.com/ElevenSpectacles/virtual-try-on/issues/94)
* lens darkness in physical units, gradient lenses, colour QA tooling ([28093fa](https://github.com/ElevenSpectacles/virtual-try-on/commit/28093faa42ee35dc4b867210fac95b83285779ff))
* lens darkness in physical units, gradient lenses, colour QA tooling ([20499d9](https://github.com/ElevenSpectacles/virtual-try-on/commit/20499d9ee1a8245be6105e234c58957e8299665a)), closes [#85](https://github.com/ElevenSpectacles/virtual-try-on/issues/85)
* lens reflections from the camera feed and the room's light direction ([4598ace](https://github.com/ElevenSpectacles/virtual-try-on/commit/4598ace82c51e9edbade7622948b4754691c4a6f))
* lens reflections from the camera feed and the room's light direction ([6ca35aa](https://github.com/ElevenSpectacles/virtual-try-on/commit/6ca35aad0e8d650aa2425fb7c43a938555e71181)), closes [#84](https://github.com/ElevenSpectacles/virtual-try-on/issues/84)
* match the webcam with grain, a slight blur and light wrap ([57c8411](https://github.com/ElevenSpectacles/virtual-try-on/commit/57c84110fdc1defd4769604f0e62507a14b048db))
* match the webcam with grain, a slight blur and light wrap ([d2ee85a](https://github.com/ElevenSpectacles/virtual-try-on/commit/d2ee85aa9157a14188543c2c317cb45a9aff0428)), closes [#86](https://github.com/ElevenSpectacles/virtual-try-on/issues/86)
* multiply contact shadow and add soft contact occlusion ([9ac1493](https://github.com/ElevenSpectacles/virtual-try-on/commit/9ac1493d7e7f31640ec8a9c749b3d07665271a96))
* multiply contact shadow and add soft contact occlusion ([974c669](https://github.com/ElevenSpectacles/virtual-try-on/commit/974c669ddf110f48c04d130668ee692fceccff55)), closes [#88](https://github.com/ElevenSpectacles/virtual-try-on/issues/88)
* one-command model prep, model lint and calibration validation ([a90c52a](https://github.com/ElevenSpectacles/virtual-try-on/commit/a90c52ae11c739a3a7cbabc2b3f1390178dd2ba7))
* one-command model prep, model lint and calibration validation ([2a3d5a4](https://github.com/ElevenSpectacles/virtual-try-on/commit/2a3d5a408862555b1e2ccab11f746ec43be6d01f)), closes [#103](https://github.com/ElevenSpectacles/virtual-try-on/issues/103)
* open temple arms at the hinge to meet the tracked head ([63231a1](https://github.com/ElevenSpectacles/virtual-try-on/commit/63231a1f0a2354a5e83637dbd20e09190ce851df))
* open temple arms at the hinge to meet the tracked head ([383bac1](https://github.com/ElevenSpectacles/virtual-try-on/commit/383bac1392d6425545eeb7d0c950a90d3db85d7d)), closes [#83](https://github.com/ElevenSpectacles/virtual-try-on/issues/83)
* opt-in tinted lens shadow ([90b7d7c](https://github.com/ElevenSpectacles/virtual-try-on/commit/90b7d7c2df0adab9522fe49297bf0f2767126bea))
* opt-in tinted lens shadow ([6a02658](https://github.com/ElevenSpectacles/virtual-try-on/commit/6a026585f05ab2f62b70f2d2dc875095a6bcdc68)), closes [#88](https://github.com/ElevenSpectacles/virtual-try-on/issues/88)
* optional card calibration for a ±1 mm PD ([35e6f74](https://github.com/ElevenSpectacles/virtual-try-on/commit/35e6f746ab463e3092792160a207ce691de00719))
* optional card calibration for a ±1 mm PD ([3fb7b4f](https://github.com/ElevenSpectacles/virtual-try-on/commit/3fb7b4f6cf9568822d90e3145692402ac685448e)), closes [#96](https://github.com/ElevenSpectacles/virtual-try-on/issues/96)
* optional ear bend of the temple tips behind the ear ([45026eb](https://github.com/ElevenSpectacles/virtual-try-on/commit/45026eb14f657e7939116f55584c916147c2bf35))
* optional ear bend of the temple tips behind the ear ([a5cb4f5](https://github.com/ElevenSpectacles/virtual-try-on/commit/a5cb4f59f74092ed5b6e70fd70412351ef6a5241)), closes [#83](https://github.com/ElevenSpectacles/virtual-try-on/issues/83)
* pad-contact nose seat (opt-in) and a pantoscopic tilt audit ([1f739bc](https://github.com/ElevenSpectacles/virtual-try-on/commit/1f739bc6a4a8cd1e778e8144f820e859ff295239))
* pad-contact nose seat (opt-in) and a pantoscopic tilt audit ([db9253e](https://github.com/ElevenSpectacles/virtual-try-on/commit/db9253e40b3d56e34e4f4b361490b5c276b4579d)), closes [#87](https://github.com/ElevenSpectacles/virtual-try-on/issues/87)
* remove frameYaw, templeWidth and templeWidthBoost ([cd1369d](https://github.com/ElevenSpectacles/virtual-try-on/commit/cd1369d10763d911a66edd47659b740b112d35c5)), closes [#101](https://github.com/ElevenSpectacles/virtual-try-on/issues/101)
* size the frame true to size from the iris-measured PD ([8d31c3f](https://github.com/ElevenSpectacles/virtual-try-on/commit/8d31c3f2cbcfda675fc1f6482c475aa5dd293692))
* size the frame true to size from the iris-measured PD ([962b7d4](https://github.com/ElevenSpectacles/virtual-try-on/commit/962b7d41ee5f8cd774596a624715b824240b5605)), closes [#92](https://github.com/ElevenSpectacles/virtual-try-on/issues/92)


### Bug Fixes

* contact-occlusion spheres follow the hinged temple arms and the ear bend ([5a45def](https://github.com/ElevenSpectacles/virtual-try-on/commit/5a45defdd81b9203cb06ba27c72eb605eb29f39a))
* contact-occlusion spheres follow the hinged temple arms and the ear bend ([7a1efed](https://github.com/ElevenSpectacles/virtual-try-on/commit/7a1efedeff841759cbe470cc1a6ce66cf7704d52))
* eight cross-feature bugs found by auditing the Roadmap 2 merge ([d63e44e](https://github.com/ElevenSpectacles/virtual-try-on/commit/d63e44e043d17681e22cd0857edfdddee7b3d94f))
* eight cross-feature bugs found by auditing the Roadmap 2 merge ([6842ac1](https://github.com/ElevenSpectacles/virtual-try-on/commit/6842ac1fdfca7b2d51a2323a74e9ed9401984caa))
* gate the contact-shadow receiver on the prop again ([6710bee](https://github.com/ElevenSpectacles/virtual-try-on/commit/6710bee611543e377678bcec62c0d3289427ea68))
* hold the frame through short tracking dropouts; turnBack and tooDark hints ([3d58b3f](https://github.com/ElevenSpectacles/virtual-try-on/commit/3d58b3f8b3881060b0c8008f9787b36e332dddb9))
* hold the frame through short tracking dropouts; turnBack and tooDark hints ([0cfa7e7](https://github.com/ElevenSpectacles/virtual-try-on/commit/0cfa7e7b1f97c2f963bbf64bb2b0d7305116ec04)), closes [#99](https://github.com/ElevenSpectacles/virtual-try-on/issues/99)


### Performance

* time-to-first-frame budget: measure, parallelise, preconnect, self-host ([eb417fe](https://github.com/ElevenSpectacles/virtual-try-on/commit/eb417fee855f9e6ec2f63cc76c29b03b4c650c26))
* time-to-first-frame budget: measure, parallelise, preconnect, self-host ([ab1fd99](https://github.com/ElevenSpectacles/virtual-try-on/commit/ab1fd993f00f0796508c782182309cf2fd23e741)), closes [#95](https://github.com/ElevenSpectacles/virtual-try-on/issues/95)


### Documentation

* **agents:** internal scene/experience composables and the 400-line SFC rule ([4cb2e83](https://github.com/ElevenSpectacles/virtual-try-on/commit/4cb2e83eb440ce03906087f6ff13c23d7bf19b3a))
* drop the company name from the license note ([334f1ee](https://github.com/ElevenSpectacles/virtual-try-on/commit/334f1eefe69a1a671243b5e7f27150b4c5085db3))
* frame-removal research spike ([41006f9](https://github.com/ElevenSpectacles/virtual-try-on/commit/41006f98dd104debeaff1316e62017205784f3cc))
* frame-removal research spike ([e363726](https://github.com/ElevenSpectacles/virtual-try-on/commit/e3637262f70c978950973676d118f2450814e32a)), closes [#100](https://github.com/ElevenSpectacles/virtual-try-on/issues/100)
* public demo on GitHub Pages and README overhaul ([2561e6e](https://github.com/ElevenSpectacles/virtual-try-on/commit/2561e6e162d8591277693ad87b87d9b807ada8a0))
* public demo on GitHub Pages and README overhaul ([512c6fb](https://github.com/ElevenSpectacles/virtual-try-on/commit/512c6fba3af349977bfdaccde20ec09b25777ec6)), closes [#104](https://github.com/ElevenSpectacles/virtual-try-on/issues/104)
* record the landed roadmap-2 PRs ([55fe695](https://github.com/ElevenSpectacles/virtual-try-on/commit/55fe6959932742f92a4b1d663034a9c86ea27ac1))
* record the landed roadmap-2 PRs ([eedcd6c](https://github.com/ElevenSpectacles/virtual-try-on/commit/eedcd6cbccff99f737cf2510b524590075619f81)), closes [#88](https://github.com/ElevenSpectacles/virtual-try-on/issues/88)
* research realism of shadows, fit, temples and colour ([49ce06b](https://github.com/ElevenSpectacles/virtual-try-on/commit/49ce06b9b19289d7e57dd961b34a60b7cae8eeb3))
* research realism of shadows, fit, temples and colour ([e6c1b42](https://github.com/ElevenSpectacles/virtual-try-on/commit/e6c1b424e0242ba10e59bda64dff045ede328f70))
* roadmap 2 status and merge plan ([e01ee0a](https://github.com/ElevenSpectacles/virtual-try-on/commit/e01ee0adde449645f12a4606c5d3e37f325c217d))
* roadmap 2 status and merge plan ([a1f8f42](https://github.com/ElevenSpectacles/virtual-try-on/commit/a1f8f42632bfb2670563cb5265dafed6ec3f4ae3))


### Refactoring

* **experience:** split VirtualTryOnExperience.vue into internal composables ([4384770](https://github.com/ElevenSpectacles/virtual-try-on/commit/43847705324f22aa610439308bc040b5172b42a9))
* **scene:** split TryOnScene.vue into internal composables ([3e80aee](https://github.com/ElevenSpectacles/virtual-try-on/commit/3e80aee95c308e2406a135f81568e04803540478))
* split TryOnScene and VirtualTryOnExperience into internal composables ([2fb4f74](https://github.com/ElevenSpectacles/virtual-try-on/commit/2fb4f7436b5c2be3f7fd79afa602e4d72d13502c))

## [4.8.1](https://github.com/ElevenSpectacles/virtual-try-on/compare/v4.8.0...v4.8.1) (2026-10-14)


### Documentation

* import ref in the usage example ([980c62d](https://github.com/ElevenSpectacles/virtual-try-on/commit/980c62dfbc60c6b7dbfa135f7cf87901a31a7e0a))
* import ref in the usage example ([725c0b0](https://github.com/ElevenSpectacles/virtual-try-on/commit/725c0b002e4d1f965ed35be8ea336c34e53de090))
* use camelCase prop names in self-hosting section ([0c3a2f1](https://github.com/ElevenSpectacles/virtual-try-on/commit/0c3a2f1da4c1c6df30eaffa4433899f8af054e82))
* use camelCase prop names in self-hosting section ([08b6741](https://github.com/ElevenSpectacles/virtual-try-on/commit/08b67415c1c05827e1aa2ecb81ba8783d108c3a9))

## [4.8.0](https://github.com/ElevenSpectacles/virtual-try-on/compare/v4.7.1...v4.8.0) (2026-10-13)


### Features

* contact shadow from a shadow map of the frame ([#6](https://github.com/ElevenSpectacles/virtual-try-on/issues/6)) ([d59fe50](https://github.com/ElevenSpectacles/virtual-try-on/commit/d59fe509e284f9eee988aedff7a2c3dda1dbfad6))
* contact shadow from a shadow map of the frame ([#6](https://github.com/ElevenSpectacles/virtual-try-on/issues/6)) ([a69146e](https://github.com/ElevenSpectacles/virtual-try-on/commit/a69146e967cd9be39f7a8f0f61bc48c5883c2d1a))
* fit verdict, frame width vs the tracked face's width ([#12](https://github.com/ElevenSpectacles/virtual-try-on/issues/12)) ([4046a25](https://github.com/ElevenSpectacles/virtual-try-on/commit/4046a25f83918d44c36a408dabfb9c02243197c4))
* fit verdict, frame width vs the tracked face's width ([#12](https://github.com/ElevenSpectacles/virtual-try-on/issues/12)) ([ff72909](https://github.com/ElevenSpectacles/virtual-try-on/commit/ff729090d70bd72622d8944efc69de02bcb7495a))
* opt-in hair occlusion of the temple arms ([#9](https://github.com/ElevenSpectacles/virtual-try-on/issues/9)) ([a9425b9](https://github.com/ElevenSpectacles/virtual-try-on/commit/a9425b9783a466a5a65cd1b6bd32a1d9b954779e))
* opt-in hair occlusion of the temple arms ([#9](https://github.com/ElevenSpectacles/virtual-try-on/issues/9)) ([b4d42c5](https://github.com/ElevenSpectacles/virtual-try-on/commit/b4d42c58a20be27dca78957e98a765ae389bea22))
* physically-based lens, Fresnel opacity and AR-coating sheen ([#10](https://github.com/ElevenSpectacles/virtual-try-on/issues/10)) ([0e60039](https://github.com/ElevenSpectacles/virtual-try-on/commit/0e60039bb60ec20ccb7fab356ae42ebc3d7ce2c4))
* physically-based lens, Fresnel opacity and AR-coating sheen ([#10](https://github.com/ElevenSpectacles/virtual-try-on/issues/10)) ([5bbfc24](https://github.com/ElevenSpectacles/virtual-try-on/commit/5bbfc24043bd36a97bb7deef5eff453033b826e0))


### Bug Fixes

* import useTryOnFrameLoop in the experience component ([caceb3b](https://github.com/ElevenSpectacles/virtual-try-on/commit/caceb3b87f5c5fd94cf484714be91b76b5890d49))
* keep rotation smoothing on and a still head still under latency prediction ([647332b](https://github.com/ElevenSpectacles/virtual-try-on/commit/647332b401688bf4f314f363339344d29ba82d6c)), closes [#15](https://github.com/ElevenSpectacles/virtual-try-on/issues/15)
* seat the frame on rigid bridge landmarks, not the iris ([#11](https://github.com/ElevenSpectacles/virtual-try-on/issues/11)) ([4889694](https://github.com/ElevenSpectacles/virtual-try-on/commit/4889694bdd1db2e32e754f29a75be461e988dd0b))
* seat the frame on rigid bridge landmarks, not the iris ([#11](https://github.com/ElevenSpectacles/virtual-try-on/issues/11)) ([c23d9d4](https://github.com/ElevenSpectacles/virtual-try-on/commit/c23d9d470894c3a207db1e39eb9c0a3b082f989a))


### Performance

* sample room lighting in the worker, one frame in four ([#5](https://github.com/ElevenSpectacles/virtual-try-on/issues/5)) ([7de3122](https://github.com/ElevenSpectacles/virtual-try-on/commit/7de3122831edf075ef31f8edee5e96a95f1543f7))


### Documentation

* README for hair occlusion ([#9](https://github.com/ElevenSpectacles/virtual-try-on/issues/9)) ([0cd2601](https://github.com/ElevenSpectacles/virtual-try-on/commit/0cd26014b9853451f11ef460ae33024be37508e4))
* README for the fit verdict, physical lens, contact shadow and lighting state ([c7486f1](https://github.com/ElevenSpectacles/virtual-try-on/commit/c7486f1c7a1f85f5e53931341303ec9a9103a4e5))
* README for the fit verdict, physical lens, contact shadow and lighting state ([62ccf6a](https://github.com/ElevenSpectacles/virtual-try-on/commit/62ccf6a242d74f874bf42e3e8ddc921ec59d065e))
* README note on fetching real footage ([e64a0ac](https://github.com/ElevenSpectacles/virtual-try-on/commit/e64a0acc9102cbae33059b98d853e9793c17b740))
* research spike on a web path to TrueDepth / metric depth ([#19](https://github.com/ElevenSpectacles/virtual-try-on/issues/19)) ([d563bd7](https://github.com/ElevenSpectacles/virtual-try-on/commit/d563bd79fda2720a26f4969c7338aa3b8ebb0ae2))
* research spike on a web path to TrueDepth / metric depth ([#19](https://github.com/ElevenSpectacles/virtual-try-on/issues/19)) ([a8e74c9](https://github.com/ElevenSpectacles/virtual-try-on/commit/a8e74c93a00b9a099d5db689fb3419de5acbf283))
* run trim-temple-tips once per model ([612d8a8](https://github.com/ElevenSpectacles/virtual-try-on/commit/612d8a811261f013973f91f444d72c9bdbe39bbe))


### Refactoring

* drop the never-built lensRefraction tier and unused noseBridgeOffset ([f056ba6](https://github.com/ElevenSpectacles/virtual-try-on/commit/f056ba60f630dc5a573e2f9721005cec705ab090))
* keep both workers' message types in types/ ([efb6a89](https://github.com/ElevenSpectacles/virtual-try-on/commit/efb6a8997d2d5a955ec0e49dbcd9b56df098505e))
* move fit-verdict and room-lighting glue into composables ([54a2c43](https://github.com/ElevenSpectacles/virtual-try-on/commit/54a2c43339101b2ecda1b9159257eb663626f49e))
* move frame placement into useTryOnPlacement ([fbd4263](https://github.com/ElevenSpectacles/virtual-try-on/commit/fbd426301b63029ade39c8af5c37aac73bb57f87))
* one placement pipeline for the component and the playground ([43ecc80](https://github.com/ElevenSpectacles/virtual-try-on/commit/43ecc80ec8c6e7050865a3fa0d165ed3a40f3abd))
* run the playground prototype on useTryOnPlacement ([d80a23f](https://github.com/ElevenSpectacles/virtual-try-on/commit/d80a23f85bb4b72c3f692b272b9e0b8b9dd35fc9))

## [4.7.1](https://github.com/ElevenSpectacles/virtual-try-on/compare/v4.7.0...v4.7.1) (2026-10-10)


### Documentation

* add Graphify rules to AGENTS.md ([278f8eb](https://github.com/ElevenSpectacles/virtual-try-on/commit/278f8eb29fc9a820af7c7b03180360fb1932d3d1))
* add Graphify rules to AGENTS.md ([d7011d0](https://github.com/ElevenSpectacles/virtual-try-on/commit/d7011d0b22866f59269a7f42d633b96fde2e5d5e))

## [4.7.0](https://github.com/ElevenSpectacles/virtual-try-on/compare/v4.6.0...v4.7.0) (2026-10-09)


### Features

* move the contact shadow down onto the cheeks ([505ca93](https://github.com/ElevenSpectacles/virtual-try-on/commit/505ca93fe94e9d81766f9c0d90933e1e5d9d014a))
* move the contact shadow down onto the cheeks ([#6](https://github.com/ElevenSpectacles/virtual-try-on/issues/6)) ([aa71a36](https://github.com/ElevenSpectacles/virtual-try-on/commit/aa71a36f4849c37745ebdbfbc12068d6e06b720b))


### Bug Fixes

* centre the contact shadow on the bridge contact, not the head ([20307f0](https://github.com/ElevenSpectacles/virtual-try-on/commit/20307f015d35f0eeb5211c0e4870bdae625dfb5e))

## [4.6.0](https://github.com/ElevenSpectacles/virtual-try-on/compare/v4.5.0...v4.6.0) (2026-10-09)


### Features

* device capability tiering with frame-time step-down ([ef666af](https://github.com/ElevenSpectacles/virtual-try-on/commit/ef666afb0f854080d5b525dfadbe05cb742ade2e))
* fixed-pose frame for a deterministic contact-shadow check ([#6](https://github.com/ElevenSpectacles/virtual-try-on/issues/6)) ([d25b594](https://github.com/ElevenSpectacles/virtual-try-on/commit/d25b59489ca4c56d67b5a6b04c33c9c925fb26ee))
* improve face tracking ([c8962e7](https://github.com/ElevenSpectacles/virtual-try-on/commit/c8962e7a71328c77b919ef9d0a7fd34e413c6c3a))
* light the frame from the room and add a contact shadow ([ea4fac2](https://github.com/ElevenSpectacles/virtual-try-on/commit/ea4fac2ef49a89c5d223a27c0ab9b14fd0167da7))
* opt-in session metrics event ([#17](https://github.com/ElevenSpectacles/virtual-try-on/issues/17)) ([1af61b3](https://github.com/ElevenSpectacles/virtual-try-on/commit/1af61b31ff3944d5bf3c319629057d2e1f0979ff))


### Bug Fixes

* apply the tier prop reactively ([a38eca9](https://github.com/ElevenSpectacles/virtual-try-on/commit/a38eca93949a3612f4771745f24a0cdfe52c1f6f))
* apply the tier prop reactively, not only at setup ([8db4e28](https://github.com/ElevenSpectacles/virtual-try-on/commit/8db4e285be4f0106920eaddb2d7a0cafce827ed2))


### Refactoring

* schedule detection through a camera-frame helper ([9eacbd9](https://github.com/ElevenSpectacles/virtual-try-on/commit/9eacbd927d7ff4c82b7737f446912c1e88579783))

## [4.5.0](https://github.com/ElevenSpectacles/virtual-try-on/compare/v4.4.0...v4.5.0) (2026-10-08)


### Features

* enable the face-mesh occluder by default, configurable globally ([2f6a1c8](https://github.com/ElevenSpectacles/virtual-try-on/commit/2f6a1c803e6a1e9c03ca804def433ee88b664c50))
* enable the face-mesh occluder by default, configurable globally ([e80c8b6](https://github.com/ElevenSpectacles/virtual-try-on/commit/e80c8b6a9a5d79942c08d37e95095a17260af4bb))
* hold frame scale on MediaPipe blink blendshapes; bump MediaPipe to 1.1.0 ([769878d](https://github.com/ElevenSpectacles/virtual-try-on/commit/769878dbef0c03e03a3d165f601d83877e4bc0f9))
* hold frame scale on MediaPipe blink blendshapes; bump MediaPipe to 1.1.0 ([6293095](https://github.com/ElevenSpectacles/virtual-try-on/commit/629309524f2cb648e31400216d8191c95cbdfb15)), closes [#7](https://github.com/ElevenSpectacles/virtual-try-on/issues/7)

## [4.4.0](https://github.com/ElevenSpectacles/virtual-try-on/compare/v4.2.0...v4.4.0) (2026-10-08)


### Features

* render the frame only on a tracked face and drop the VueUse peer ([127c6ef](https://github.com/ElevenSpectacles/virtual-try-on/commit/127c6efab3ba89f4ee3e521200be3b79ffbb8edf))
* render the frame only on a tracked face and drop the VueUse peer ([d29f869](https://github.com/ElevenSpectacles/virtual-try-on/commit/d29f86961a0b8608c557917c32a1dac67d7af3bc))


### Bug Fixes

* **deps:** update nuxt kit, TresJS and dev tooling to latest minors ([e2ec4c0](https://github.com/ElevenSpectacles/virtual-try-on/commit/e2ec4c093c76a64e3e920fadace77bc576ce6c1e))
* **deps:** update nuxt kit, TresJS and dev tooling to latest minors ([c2be24f](https://github.com/ElevenSpectacles/virtual-try-on/commit/c2be24fd59151977e497747fdc587233c22ba2cc))

## [4.2.0](https://github.com/ElevenSpectacles/virtual-try-on/compare/v4.1.0...v4.2.0) (2026-10-08)


### Features

* ship TresJS and three with the module ([b30f2f2](https://github.com/ElevenSpectacles/virtual-try-on/commit/b30f2f2346fc43d44b4bb0be89edc4c1e30a8991))
* ship TresJS and three with the module ([6d07391](https://github.com/ElevenSpectacles/virtual-try-on/commit/6d073912a69affa9675bff32755a0147fdbbfc73))


### Bug Fixes

* stand the frame off the face so it tracks turned heads ([f1f3671](https://github.com/ElevenSpectacles/virtual-try-on/commit/f1f3671cf42d853e4413f372b7d190d52df98f97))
* stand the frame off the face so it tracks turned heads ([46b1a82](https://github.com/ElevenSpectacles/virtual-try-on/commit/46b1a82f55544325cd60ebaa2a4fae275f4ebf4b))
* stop the occluder cutting off the near temple on turned heads ([0c55ac4](https://github.com/ElevenSpectacles/virtual-try-on/commit/0c55ac4fd4314215d76a31c0ca539b9a0d92dfe7))
* stop the occluder cutting off the near temple on turned heads ([6ec70ce](https://github.com/ElevenSpectacles/virtual-try-on/commit/6ec70ce85cff6a6ecd5c59ce0fa08feb7b7ace34))

## [4.1.0](https://github.com/ElevenSpectacles/virtual-try-on/compare/v4.0.0...v4.1.0) (2026-10-08)


### Features

* ship @mediapipe/tasks-vision as a pinned dependency ([ff9fbc0](https://github.com/ElevenSpectacles/virtual-try-on/commit/ff9fbc009869ff15063578230344d57fdd6ed099))
* ship @mediapipe/tasks-vision as a pinned dependency ([42d2d39](https://github.com/ElevenSpectacles/virtual-try-on/commit/42d2d39acfeb9458ba54e7f06e3d7027050d22eb))


### Documentation

* title the README Virtual Try-On ([22cbcef](https://github.com/ElevenSpectacles/virtual-try-on/commit/22cbcefc71d3fedb4691480d92a38fab9b4c0dbb))

## [4.0.0](https://github.com/ElevenSpectacles/virtual-try-on/compare/v3.0.1...v4.0.0) (2026-10-07)


### ⚠ BREAKING CHANGES

* $tryOnLogger, useTryOnLogger and the TryOnLogger type are removed. Log TRY_ON_ERROR events from your track handler instead.
* @tresjs/cientos is no longer a peer dependency; @tresjs/core (provided by @tresjs/nuxt) is.
* the built-in consent screen, error panel, guide overlay and tuning sliders are gone, simplifiedControls is removed, @nuxt/ui is no longer a peer, and the component fills its container instead of sizing itself. Hosts render their UI in the default slot and call start() (or pass auto-start).
* @nuxtjs/i18n and vue-i18n are no longer peer dependencies and virtualTryOn.* messages are no longer registered. Hosts that overrode those keys must drop the overrides.

### Features

* drop @tresjs/cientos for three's own loaders ([76a9b72](https://github.com/ElevenSpectacles/virtual-try-on/commit/76a9b729eed4d231712d0e67444cc7123d5e4975))
* drop i18n, ship English-only copy ([25e0e35](https://github.com/ElevenSpectacles/virtual-try-on/commit/25e0e3569c94dc99f765c5b6ce3ebc0c43bc27ad))
* drop the logger; report failures through track ([aade811](https://github.com/ElevenSpectacles/virtual-try-on/commit/aade811a7489e22ee487cf287edbf08acab907ec))
* make VirtualTryOnExperience headless ([036d433](https://github.com/ElevenSpectacles/virtual-try-on/commit/036d433e321b886c3c9cb0cab146b9a360635122))


### Bug Fixes

* dedupe vue, three and tres peers to the host's copy ([56943db](https://github.com/ElevenSpectacles/virtual-try-on/commit/56943dbeeab44da9da36c5822ec527c0f79beb7c))


### Documentation

* link the Eleven Spectacles website ([710865d](https://github.com/ElevenSpectacles/virtual-try-on/commit/710865de0e929b0588576437488f20ebf8c75580))

## [3.0.1](https://github.com/ElevenSpectacles/virtual-try-on/compare/v3.0.0...v3.0.1) (2026-10-07)


### Bug Fixes

* publish to npm as a public package ([e417964](https://github.com/ElevenSpectacles/virtual-try-on/commit/e4179649c105da6b819cb693c21edb2b30e70707))
* publish to npm as a public package ([6a8affa](https://github.com/ElevenSpectacles/virtual-try-on/commit/6a8affaa8b5708c44a3dd1d68cdbee8273c85ad9))

## [3.0.0](https://github.com/ElevenSpectacles/virtual-try-on/compare/v2.0.0...v3.0.0) (2026-10-07)


### ⚠ BREAKING CHANGES

* hosts must point `modules` at the package (or `src/module` for local checkouts), import types from the package entry, own the modal UI, and provide `$tryOnLogger` instead of `useLogger()`.

### Features

* add safeguards ([1e12d4e](https://github.com/ElevenSpectacles/virtual-try-on/commit/1e12d4ea822f77423962c1576a5d0a7c3fa3ae80))
* add safeguards ([9c8b99d](https://github.com/ElevenSpectacles/virtual-try-on/commit/9c8b99d053a8e0f74c235229037d3b247b5cce9b))
* improve typesafety ([fb0b33a](https://github.com/ElevenSpectacles/virtual-try-on/commit/fb0b33adf078df1f814a08ddfb496e300aab8b6d))
* improve typesafety ([9a362e6](https://github.com/ElevenSpectacles/virtual-try-on/commit/9a362e6c30173f11af2fcac12664fce895991ce0))
* publish to npm via @nuxt/module-builder ([959b580](https://github.com/ElevenSpectacles/virtual-try-on/commit/959b580b3ef6ab9b82376b23ac2a06b093b7c8ee))


### Bug Fixes

* add explicit imports for host without auto-imports ([a2e23e7](https://github.com/ElevenSpectacles/virtual-try-on/commit/a2e23e7068165625961196730a01ecfc404110af))
* add explicit imports for host without auto-imports ([1117ec6](https://github.com/ElevenSpectacles/virtual-try-on/commit/1117ec6d16fc84c6404bd3c837a0ef94e614bfa6))
* **modal:** link the privacy policy by path for typed host routes ([c0e50e4](https://github.com/ElevenSpectacles/virtual-try-on/commit/c0e50e422df4c41ea15e64e0c8a94f674b28db3d))
* **modal:** link the privacy policy by path for typed host routes ([7f73d7b](https://github.com/ElevenSpectacles/virtual-try-on/commit/7f73d7bfbe6969a54df2849bee4a0356f9515fee))
* publish under the [@eleven](https://github.com/eleven).spectacles npm scope ([eef1c33](https://github.com/ElevenSpectacles/virtual-try-on/commit/eef1c33eb69508466fa8d7340e8870451a7292ac))
* publish under the [@eleven](https://github.com/eleven).spectacles npm scope ([24ebe39](https://github.com/ElevenSpectacles/virtual-try-on/commit/24ebe399ce40c98e3c7ee111b118ec2b2d2732b8))
* **TryOnScene:** dispose occluder geometry and bbox helper ([dea8f14](https://github.com/ElevenSpectacles/virtual-try-on/commit/dea8f14e94f11bb16120e1458854e929c8a32bbf))


### Documentation

* mark GLB compression resolved and fix host script paths ([002e7cf](https://github.com/ElevenSpectacles/virtual-try-on/commit/002e7cf4a1a47322a14076ac3010360812e43a9a))
* mark GLB compression resolved, fix host script paths ([ff9e572](https://github.com/ElevenSpectacles/virtual-try-on/commit/ff9e5727c3e10803a5acf0bea9a752a541eb640b))

## [2.0.0](https://github.com/ElevenSpectacles/virtual-try-on/compare/virtual-try-on-v1.0.0...virtual-try-on-v2.0.0) (2026-10-07)


### ⚠ BREAKING CHANGES

* hosts must point `modules` at the package (or `src/module` for local checkouts), import types from the package entry, own the modal UI, and provide `$tryOnLogger` instead of `useLogger()`.

### Features

* add safeguards ([1e12d4e](https://github.com/ElevenSpectacles/virtual-try-on/commit/1e12d4ea822f77423962c1576a5d0a7c3fa3ae80))
* add safeguards ([9c8b99d](https://github.com/ElevenSpectacles/virtual-try-on/commit/9c8b99d053a8e0f74c235229037d3b247b5cce9b))
* improve typesafety ([fb0b33a](https://github.com/ElevenSpectacles/virtual-try-on/commit/fb0b33adf078df1f814a08ddfb496e300aab8b6d))
* improve typesafety ([9a362e6](https://github.com/ElevenSpectacles/virtual-try-on/commit/9a362e6c30173f11af2fcac12664fce895991ce0))
* publish to npm via @nuxt/module-builder ([959b580](https://github.com/ElevenSpectacles/virtual-try-on/commit/959b580b3ef6ab9b82376b23ac2a06b093b7c8ee))


### Bug Fixes

* add explicit imports for host without auto-imports ([a2e23e7](https://github.com/ElevenSpectacles/virtual-try-on/commit/a2e23e7068165625961196730a01ecfc404110af))
* add explicit imports for host without auto-imports ([1117ec6](https://github.com/ElevenSpectacles/virtual-try-on/commit/1117ec6d16fc84c6404bd3c837a0ef94e614bfa6))
* **modal:** link the privacy policy by path for typed host routes ([c0e50e4](https://github.com/ElevenSpectacles/virtual-try-on/commit/c0e50e422df4c41ea15e64e0c8a94f674b28db3d))
* **modal:** link the privacy policy by path for typed host routes ([7f73d7b](https://github.com/ElevenSpectacles/virtual-try-on/commit/7f73d7bfbe6969a54df2849bee4a0356f9515fee))
* **TryOnScene:** dispose occluder geometry and bbox helper ([dea8f14](https://github.com/ElevenSpectacles/virtual-try-on/commit/dea8f14e94f11bb16120e1458854e929c8a32bbf))


### Documentation

* mark GLB compression resolved and fix host script paths ([002e7cf](https://github.com/ElevenSpectacles/virtual-try-on/commit/002e7cf4a1a47322a14076ac3010360812e43a9a))
* mark GLB compression resolved, fix host script paths ([ff9e572](https://github.com/ElevenSpectacles/virtual-try-on/commit/ff9e5727c3e10803a5acf0bea9a752a541eb640b))
