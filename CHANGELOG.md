# [6.0.0](https://gitlab.com/aa-dev/demiurgo/compare/v5.3.0...v6.0.0) (2026-10-30)


### Bug Fixes

* **gea:** storybook en GitLab Pages sin cortes por exceso de pedidos ([f5e8684](https://gitlab.com/aa-dev/demiurgo/commit/f5e86842368aaf6a453a87a0dd33016fe76e5018))


* feat!: migrar a MUI 6 y quitar MUI X ([6d41884](https://gitlab.com/aa-dev/demiurgo/commit/6d41884c9a9c2d65444da27f6b58799e9c0200a0))


### BREAKING CHANGES

* los consumidores necesitan @mui/material e icons-material
6.5+ y @mui/lab 6. Gandalf se verificó en MUI 6 sin cambios visuales.

Refs: SA-5522

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>

# [5.3.0](https://gitlab.com/aa-dev/demiurgo/compare/v5.2.0...v5.3.0) (2026-05-05)

### Features

- **colors:** change colors banner ([18b4cfb](https://gitlab.com/aa-dev/demiurgo/commit/18b4cfbe4f6447e82631ff357b5de95a9dd1eccf))

# [5.2.0](https://gitlab.com/aa-dev/demiurgo/compare/v5.1.0...v5.2.0) (2026-04-29)

### Bug Fixes

- **flash:** flash sale fix pipeline ([e31924c](https://gitlab.com/aa-dev/demiurgo/commit/e31924cfea06bd22a8cbbc97c606da4cbc1081f7))
- **jest:** fix jest pipeline ([a121a73](https://gitlab.com/aa-dev/demiurgo/commit/a121a7325547608d5fa839eb1c44d0c854d580bc))
- **pipeline:** fix pipeline ([b086659](https://gitlab.com/aa-dev/demiurgo/commit/b08665903cb6c73c801b6a2b9c95ed6b124d166e))

### Features

- **banner:** adapt flash ([5c2956b](https://gitlab.com/aa-dev/demiurgo/commit/5c2956ba27864496c677ef965d95d30e0548a6c1))

# [5.1.0](https://gitlab.com/aa-dev/demiurgo/compare/v5.0.3...v5.1.0) (2025-08-06)

### Features

- **fileupload:** error messages imprv ([97b9e71](https://gitlab.com/aa-dev/demiurgo/commit/97b9e718cc879835e0d153a11cf0873b04703924))

## [5.0.3](https://gitlab.com/aa-dev/demiurgo/compare/v5.0.2...v5.0.3) (2025-07-28)

### Bug Fixes

- **calendar:** calendar ui fixes ([1a83c24](https://gitlab.com/aa-dev/demiurgo/commit/1a83c24e6e15736b051909d5546b76129b25a630))
- **fileupload:** error msj fix ([df604dc](https://gitlab.com/aa-dev/demiurgo/commit/df604dcbfcb7055977f95c737a95966b2c095073))

## [5.0.2](https://gitlab.com/aa-dev/demiurgo/compare/v5.0.1...v5.0.2) (2025-07-24)

### Bug Fixes

- **calendar:** calendar ui fixes ([490ac44](https://gitlab.com/aa-dev/demiurgo/commit/490ac44da49d714e0ea3c30e9a447902832c449e))

## [5.0.1](https://gitlab.com/aa-dev/demiurgo/compare/v5.0.0...v5.0.1) (2025-07-16)

### Bug Fixes

- **fileuplod:** error message from param ([c4412c8](https://gitlab.com/aa-dev/demiurgo/commit/c4412c8cda20be3438f06b64dd4cea8a7b282623))

# [5.0.0](https://gitlab.com/aa-dev/demiurgo/compare/v4.2.2...v5.0.0) (2025-07-15)

### Bug Fixes

- **calendar:** fixing bugs in action bar ([d530acc](https://gitlab.com/aa-dev/demiurgo/commit/d530acc8ffddef3c2dfc0a381eff3dc5636b7a1f))
- **fileupload:** delete icon on error ([c3943d6](https://gitlab.com/aa-dev/demiurgo/commit/c3943d69d073eb08f1f08d866e981fd7077a4220))

### Code Refactoring

- **calendar:** new calendar implementation with react daypicker ([a54a357](https://gitlab.com/aa-dev/demiurgo/commit/a54a3570720e95c3e719667e5c1064f1e0201378))

### BREAKING CHANGES

- **calendar:** requiere changes in calendar implementations

# [4.2.0](https://gitlab.com/aa-dev/demiurgo/compare/v4.1.1...v4.2.0) (2025-07-10)

### Features

- **fileupload:** add webp to fileupload ([8948d7c](https://gitlab.com/aa-dev/demiurgo/commit/8948d7c6f4faadc95fdd9d962f464b07677eb4c2))

## [4.1.1](https://gitlab.com/aa-dev/demiurgo/compare/v4.1.0...v4.1.1) (2025-07-04)

### Bug Fixes

- **calendar:** fix month selection ([b79b353](https://gitlab.com/aa-dev/demiurgo/commit/b79b35360e5b3981497da438b0bb883b8eeae918))
- **calendar:** fixing bugs in action bar ([93eba7a](https://gitlab.com/aa-dev/demiurgo/commit/93eba7a0c87eeee0803c866eef560c64c1ca5d23))

# [4.1.0](https://gitlab.com/aa-dev/demiurgo/compare/v4.0.0...v4.1.0) (2025-06-26)

### Features

- **calendar:** merge dev into staging: resolve conflicts ([0156452](https://gitlab.com/aa-dev/demiurgo/commit/0156452c5cfec9dd94501908a9b96f697404bbd4))

# [4.0.0](https://gitlab.com/aa-dev/demiurgo/compare/v3.0.0...v4.0.0) (2025-06-17)

### Code Refactoring

- **calendar:** new calendar implementation with react daypicker ([729f9f7](https://gitlab.com/aa-dev/demiurgo/commit/729f9f73b0693837d3afc6244c4abf2433f21dc7))
- **calendar:** new calendar implementation with react daypicker ([a389644](https://gitlab.com/aa-dev/demiurgo/commit/a389644fe73e2aa549b2b37e6995abdbfb5f7fc0))
- **calendar:** new calendar implementation with react daypicker ([929cf26](https://gitlab.com/aa-dev/demiurgo/commit/929cf2618fb80ed8a837b885083da12d37968fe3))

### BREAKING CHANGES

- **calendar:** requiere changes in calendar implementations
- **calendar:** requiere changes in calendar implementations
- **calendar:** requiere changes in calendar implementations

# [3.0.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.49.10...v3.0.0) (2025-06-17)

### Bug Fixes

- **calendar:** fixing bugs in action bar ([ac0972a](https://gitlab.com/aa-dev/demiurgo/commit/ac0972a98dc097ffe505becab697d05bc1996694))

### Code Refactoring

- **calendar:** new calendar implementation with react daypicker ([a54a357](https://gitlab.com/aa-dev/demiurgo/commit/a54a3570720e95c3e719667e5c1064f1e0201378))

### BREAKING CHANGES

- **calendar:** requiere changes in calendar implementations

## [2.49.11](https://gitlab.com/aa-dev/demiurgo/compare/v2.49.10...v2.49.11) (2025-05-13)

### Bug Fixes

- **calendar:** fixing bugs in action bar ([ac0972a](https://gitlab.com/aa-dev/demiurgo/commit/ac0972a98dc097ffe505becab697d05bc1996694))

## [2.49.10](https://gitlab.com/aa-dev/demiurgo/compare/v2.49.9...v2.49.10) (2025-05-12)

### Bug Fixes

- **fileupload:** padding reducc ([135b34c](https://gitlab.com/aa-dev/demiurgo/commit/135b34c40a248035cc26e531ce4e7d58bee98847))

## [2.49.9](https://gitlab.com/aa-dev/demiurgo/compare/v2.49.8...v2.49.9) (2025-05-12)

### Bug Fixes

- **calendar:** fixing bugs in action bar ([8b11e61](https://gitlab.com/aa-dev/demiurgo/commit/8b11e61dc8de5b2124178e3ebb94235f4517a774))

## [2.49.8](https://gitlab.com/aa-dev/demiurgo/compare/v2.49.7...v2.49.8) (2025-05-12)

### Bug Fixes

- **fileupload:** trash icon display fix ([9adfc5f](https://gitlab.com/aa-dev/demiurgo/commit/9adfc5f92bdcdad65042b3081da73259a9e20bf8))

## [2.49.7](https://gitlab.com/aa-dev/demiurgo/compare/v2.49.6...v2.49.7) (2025-05-09)

### Bug Fixes

- **fileupload:** delete icon fix ([57f5ab4](https://gitlab.com/aa-dev/demiurgo/commit/57f5ab45914fcdbbfceaa662097da22c8a9f4c83))

## [2.49.6](https://gitlab.com/aa-dev/demiurgo/compare/v2.49.5...v2.49.6) (2025-05-09)

### Bug Fixes

- **fileupload:** delete icon on error ([4d59eef](https://gitlab.com/aa-dev/demiurgo/commit/4d59eef96d667810cf23806e9b04aea236e2e125))
- **fileupload:** delete icon on error ([3d4ac6c](https://gitlab.com/aa-dev/demiurgo/commit/3d4ac6c2e9ba490ba816dbb2655b722e8f073eed))
- fix uploader ([c33c294](https://gitlab.com/aa-dev/demiurgo/commit/c33c2947dcb44aa9819532af17b5a8753f514746))

## [2.49.5](https://gitlab.com/aa-dev/demiurgo/compare/v2.49.4...v2.49.5) (2025-05-09)

### Bug Fixes

- **fileupload:** delete icon on error ([c3943d6](https://gitlab.com/aa-dev/demiurgo/commit/c3943d69d073eb08f1f08d866e981fd7077a4220))

## [2.49.4](https://gitlab.com/aa-dev/demiurgo/compare/v2.49.3...v2.49.4) (2025-05-08)

### Bug Fixes

- **fileupload:** allow re-uploading files ([5f230ae](https://gitlab.com/aa-dev/demiurgo/commit/5f230ae4427672c9d56bee176c2dbff56825123c))

## [2.49.3](https://gitlab.com/aa-dev/demiurgo/compare/v2.49.2...v2.49.3) (2025-04-29)

### Bug Fixes

- **fileupload:** font size ([10993da](https://gitlab.com/aa-dev/demiurgo/commit/10993daa318524d7a0286bf33bbef5aa22608469))

## [2.49.2](https://gitlab.com/aa-dev/demiurgo/compare/v2.49.1...v2.49.2) (2025-04-25)

### Bug Fixes

- **fileupload:** dl term fix ([e53076e](https://gitlab.com/aa-dev/demiurgo/commit/e53076ea50af91f25eb487411981554312ae3278))

## [2.49.1](https://gitlab.com/aa-dev/demiurgo/compare/v2.49.0...v2.49.1) (2025-04-14)

### Bug Fixes

- **fileupload:** typo fix ([339f028](https://gitlab.com/aa-dev/demiurgo/commit/339f028b5df34242b953383795d34aba20b7d155))

# [2.49.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.48.3...v2.49.0) (2025-04-11)

### Features

- **uploader:** ia error handle ([26c0d9f](https://gitlab.com/aa-dev/demiurgo/commit/26c0d9fe04c8b74c3aadae629ceade0c75bb25dd))

## [2.48.3](https://gitlab.com/aa-dev/demiurgo/compare/v2.48.2...v2.48.3) (2025-04-07)

### Bug Fixes

- **calendar:** fixing bugs in action bar ([b461f68](https://gitlab.com/aa-dev/demiurgo/commit/b461f681decb2ce982009749f58548987a5f8608))
- **calendar:** fixing bugs in action bar ([7cabee5](https://gitlab.com/aa-dev/demiurgo/commit/7cabee5f0d781825b81b41421fb0b78b0c741d33))

## [2.48.2](https://gitlab.com/aa-dev/demiurgo/compare/v2.48.1...v2.48.2) (2025-04-03)

### Bug Fixes

- **calendar:** fixing bugs in action bar ([d530acc](https://gitlab.com/aa-dev/demiurgo/commit/d530acc8ffddef3c2dfc0a381eff3dc5636b7a1f))

## [2.48.1](https://gitlab.com/aa-dev/demiurgo/compare/v2.48.0...v2.48.1) (2025-04-03)

### Bug Fixes

- **fileupload:** uploader error callback ([1e58855](https://gitlab.com/aa-dev/demiurgo/commit/1e588554e9af557b43243fb0b392072ba0814421))

# [2.48.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.47.0...v2.48.0) (2025-04-03)

### Features

- **fileupload:** file upload new functions ([5fcdc99](https://gitlab.com/aa-dev/demiurgo/commit/5fcdc99add2edfda0f5d54a57e3102289ab26e57))

# [2.47.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.46.5...v2.47.0) (2025-04-01)

### Features

- **countdown:** onComplete callback included on contdown component ([7f07d56](https://gitlab.com/aa-dev/demiurgo/commit/7f07d56faa908f042c59530a1d0d6621dd94c648))

## [2.46.5](https://gitlab.com/aa-dev/demiurgo/compare/v2.46.4...v2.46.5) (2025-03-27)

### Bug Fixes

- **calendar:** fixing bugs in action bar ([0a1f191](https://gitlab.com/aa-dev/demiurgo/commit/0a1f1918d29d7da26663db800f70febc92801ff7))

## [2.46.4](https://gitlab.com/aa-dev/demiurgo/compare/v2.46.3...v2.46.4) (2025-03-17)

### Bug Fixes

- **fileupload:** duplicated uploaded file fix ([e39f9f1](https://gitlab.com/aa-dev/demiurgo/commit/e39f9f1753a26887f2255d2e214fd2152e2753fe))

## [2.46.3](https://gitlab.com/aa-dev/demiurgo/compare/v2.46.2...v2.46.3) (2025-03-12)

### Bug Fixes

- **survey-modal:** fix survey-modal color ([388413a](https://gitlab.com/aa-dev/demiurgo/commit/388413ab73b51470a941497c6754d00b61b8eec8))
- **survey:** survey modal fix ([75dec95](https://gitlab.com/aa-dev/demiurgo/commit/75dec953978591d6c71d0e068f679404e40a3938))

## [2.46.2](https://gitlab.com/aa-dev/demiurgo/compare/v2.46.1...v2.46.2) (2025-03-10)

### Bug Fixes

- **fileuplod:** css style change ([7922936](https://gitlab.com/aa-dev/demiurgo/commit/79229362b683676b499a4283a25c9604ee99c030))

# [2.46.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.45.2...v2.46.0) (2025-02-25)

### Features

- **fileupload:** new component file uploader ([95c9481](https://gitlab.com/aa-dev/demiurgo/commit/95c9481459d1524f8b458683c199b86f809c88b8))

## [2.45.2](https://gitlab.com/aa-dev/demiurgo/compare/v2.45.1...v2.45.2) (2025-02-24)

### Bug Fixes

- **calendar:** fixing bugs in action bar ([9171d53](https://gitlab.com/aa-dev/demiurgo/commit/9171d5353d416ea8fb3d90d8a98f9cb89ad5e7d9))

## [2.45.1](https://gitlab.com/aa-dev/demiurgo/compare/v2.45.0...v2.45.1) (2025-02-21)

### Bug Fixes

- **calendar:** fixing bugs in action bar ([ea3c6a1](https://gitlab.com/aa-dev/demiurgo/commit/ea3c6a117822b031a8d1d95debf34b8dff894d7e))
- **small fix:** button mobile ([63a785f](https://gitlab.com/aa-dev/demiurgo/commit/63a785fd4c5fa9da3f0968ba28c6e1f6446dfb75))

# [2.45.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.44.5...v2.45.0) (2025-02-20)

### Features

- **suveymodal:** add surveymodal on demiurgo ([efe449e](https://gitlab.com/aa-dev/demiurgo/commit/efe449ed727e2d438036d3034d0bc53233d724d3))

## [2.44.5](https://gitlab.com/aa-dev/demiurgo/compare/v2.44.4...v2.44.5) (2025-02-14)

### Bug Fixes

- **calendar:** fixing bugs in action bar ([17023db](https://gitlab.com/aa-dev/demiurgo/commit/17023db428563e4fd23c36f518db33687cf7f919))
- **feedbackad:** icon aligment fix ([5ffa7c1](https://gitlab.com/aa-dev/demiurgo/commit/5ffa7c1b9f2cde7cd5694b59be24f356477ae06d))
- **feedbackad:** tab change ([be0d2cf](https://gitlab.com/aa-dev/demiurgo/commit/be0d2cfe987f1f1506adf85458a808bddb7dcee2))
- readme change ([2f19291](https://gitlab.com/aa-dev/demiurgo/commit/2f19291517a23556a5f9d49fa11494c3b45e8dff))

## [2.44.4](https://gitlab.com/aa-dev/demiurgo/compare/v2.44.3...v2.44.4) (2025-02-13)

### Bug Fixes

- readme change ([88924b2](https://gitlab.com/aa-dev/demiurgo/commit/88924b21d1098e968d4653dc3c3bb43d032a5496))

## [2.44.3](https://gitlab.com/aa-dev/demiurgo/compare/v2.44.2...v2.44.3) (2025-02-12)

### Bug Fixes

- **calendar:** fixing bugs in action bar ([198427b](https://gitlab.com/aa-dev/demiurgo/commit/198427b7a6397a3919955804de8bc8e5649cf54a))
- **calendar:** fixing bugs in action bar ([dd1f7b5](https://gitlab.com/aa-dev/demiurgo/commit/dd1f7b5bd1ea0c40a2deca61ee5bd76591433f94))

## [2.44.2](https://gitlab.com/aa-dev/demiurgo/compare/v2.44.1...v2.44.2) (2025-02-10)

### Bug Fixes

- **calendar:** fixing bugs in action bar ([2a19af5](https://gitlab.com/aa-dev/demiurgo/commit/2a19af54cfb6e879819cf47d1cbdb0b74b2a50f4))

### Performance Improvements

- **calendar:** day picker INP optimization ([3561f8e](https://gitlab.com/aa-dev/demiurgo/commit/3561f8e17e94f1239c25b067feb5ce3240dba8a2))

## [2.44.1](https://gitlab.com/aa-dev/demiurgo/compare/v2.44.0...v2.44.1) (2025-01-30)

### Bug Fixes

- **calendar:** fixing bugs in action bar ([63ba501](https://gitlab.com/aa-dev/demiurgo/commit/63ba501d68baad688fc9fd8859ca2b2647021b39))

# [2.44.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.43.0...v2.44.0) (2025-01-30)

### Bug Fixes

- **calendar:** fixing bugs in action bar ([b2487bb](https://gitlab.com/aa-dev/demiurgo/commit/b2487bbfc952ce609b215fba47c3cf55a3faafe1))
- **calendar:** fixing bugs in action bar ([2cb0b3f](https://gitlab.com/aa-dev/demiurgo/commit/2cb0b3f64e71ea9d72040a714495f989d52d966f))

### Features

- **survey:** suvey data type ([b1e3675](https://gitlab.com/aa-dev/demiurgo/commit/b1e3675701a69e2bfe9998c31b778fc66459bb9d))

# [2.43.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.42.0...v2.43.0) (2025-01-29)

### Features

- **feedbackad:** feedbackad component ([2166f3f](https://gitlab.com/aa-dev/demiurgo/commit/2166f3fd7c2736b1552f91950e97acefa2c59e9e))
- **feedbackad:** feedbackad component ([b4f3126](https://gitlab.com/aa-dev/demiurgo/commit/b4f31267a76ee2be4b9d29b079978653d48241d0))

# [2.42.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.41.0...v2.42.0) (2025-01-28)

### Bug Fixes

- **calendar:** fixing bugs in action bar ([5699cac](https://gitlab.com/aa-dev/demiurgo/commit/5699cac20a5c04941a641d9a43d8a72553918900))
- **calendar:** fixing bugs in action bar ([f0b4360](https://gitlab.com/aa-dev/demiurgo/commit/f0b43601784dab921b3a240096cbdd5de76be582))

### Features

- **survey:** suvey data type ([45c63c9](https://gitlab.com/aa-dev/demiurgo/commit/45c63c9408067e80c68c454db6f8fa016d58f247))

# [2.40.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.39.0...v2.40.0) (2024-12-17)

### Features

- **calendar:** add contrast + monthchange prop ([0e20016](https://gitlab.com/aa-dev/demiurgo/commit/0e200162f3faf96b06253547a23abb4fc7a354b7))

# [2.39.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.38.0...v2.39.0) (2024-12-06)

### Features

- **banner:** set margin to listado page ([bfec2ee](https://gitlab.com/aa-dev/demiurgo/commit/bfec2eebf20e0cce76351f69197e79c51d3c4054))
- **calendar:** demand calendar variant ([d2cac84](https://gitlab.com/aa-dev/demiurgo/commit/d2cac8422200d32c9727f0a1fa4a6d1ca7ee586d))

# [2.38.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.37.0...v2.38.0) (2024-11-05)

### Features

- **cybermondaybanner:** add html attributes for gtm ([48f6644](https://gitlab.com/aa-dev/demiurgo/commit/48f66448bf24ebd868f2eb1a8fa4dfe4968a8362))

# [2.37.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.36.0...v2.37.0) (2024-10-24)

### Features

- **cybermondaybanner:** optional banner cta ([06f23e2](https://gitlab.com/aa-dev/demiurgo/commit/06f23e2e4551dbe702328fb76211ce9f56678292))

# [2.36.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.35.0...v2.36.0) (2024-10-17)

### Features

- **banner:** cybermonday banner ([101c770](https://gitlab.com/aa-dev/demiurgo/commit/101c77053fe78cf83a3810f1f27502e891f2f88f))

# [2.35.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.34.0...v2.35.0) (2024-10-15)

### Features

- **banner:** new cybermonday banner ([897d9e3](https://gitlab.com/aa-dev/demiurgo/commit/897d9e37288abca4b2685c658b25932e7e94ed2f))

# [2.34.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.33.2...v2.34.0) (2024-10-14)

### Bug Fixes

- **calendar:** fixing bugs in action bar ([a7d6eb3](https://gitlab.com/aa-dev/demiurgo/commit/a7d6eb391cc2877a87c7798ad14ac2d3e76ddd29))

### Features

- **banner:** new cybermonday banner ([dc24b0c](https://gitlab.com/aa-dev/demiurgo/commit/dc24b0c7a68658ce8086e9baef5c85754677a1ec))

## [2.33.2](https://gitlab.com/aa-dev/demiurgo/compare/v2.33.1...v2.33.2) (2024-09-03)

### Bug Fixes

- **calendar:** fixing bugs in action bar ([01ade77](https://gitlab.com/aa-dev/demiurgo/commit/01ade77493bae863451e7fa73effb79d6678d783))

## [2.33.1](https://gitlab.com/aa-dev/demiurgo/compare/v2.33.0...v2.33.1) (2024-08-23)

### Bug Fixes

- **calendar:** fixing bugs in action bar ([bd6cd1f](https://gitlab.com/aa-dev/demiurgo/commit/bd6cd1fd218fe6a101bf823d105196590d461e9e))
- **calendar:** fixing bugs in action bar ([0c33ead](https://gitlab.com/aa-dev/demiurgo/commit/0c33eada1fa6bfb9b34fb33ad384ad7d55494cc3))

# [2.33.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.32.5...v2.33.0) (2024-07-04)

### Features

- **snackbar:** snackbar component and story ([ac59851](https://gitlab.com/aa-dev/demiurgo/commit/ac5985178030154d44c288bc949aa6dfb8bc8c40))

## [2.32.5](https://gitlab.com/aa-dev/demiurgo/compare/v2.32.4...v2.32.5) (2024-06-28)

### Bug Fixes

- **calendar:** fixing bugs in action bar ([0baba26](https://gitlab.com/aa-dev/demiurgo/commit/0baba269cbd55cca7a60359b6dcfc3d29b7b21ae))

## [2.32.4](https://gitlab.com/aa-dev/demiurgo/compare/v2.32.3...v2.32.4) (2024-06-26)

### Bug Fixes

- **calendar:** fixing bugs in action bar ([b4d17c7](https://gitlab.com/aa-dev/demiurgo/commit/b4d17c76a52936be84437ab2ab1085f440849b5e))

## [2.32.3](https://gitlab.com/aa-dev/demiurgo/compare/v2.32.2...v2.32.3) (2024-06-26)

### Bug Fixes

- **calendar:** fixing bugs in action bar ([50f23e9](https://gitlab.com/aa-dev/demiurgo/commit/50f23e9f3bf0a338bff38d1d16957e3f9c02272f))
- **calendar:** fixing bugs in action bar ([084b004](https://gitlab.com/aa-dev/demiurgo/commit/084b00435054d3b6efecbce2305663f6c1b48f70))

## [2.32.1](https://gitlab.com/aa-dev/demiurgo/compare/v2.32.0...v2.32.1) (2024-06-12)

### Bug Fixes

- **calendar:** some changes, improves and fixes ([591a1ae](https://gitlab.com/aa-dev/demiurgo/commit/591a1ae50e277ab2d7b2bbc93174f9bb6718ddc6))
- **calendar:** some changes, improves and fixes ([3f262b7](https://gitlab.com/aa-dev/demiurgo/commit/3f262b7a2ff3d2af150c051b409c789b867c9990))

# [2.32.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.31.2...v2.32.0) (2024-06-10)

### Bug Fixes

- **readme:** adding comment in readme ([dd4ec57](https://gitlab.com/aa-dev/demiurgo/commit/dd4ec57eea0c4d6f202a55c5444937c30bd65fc0))

### Features

- **calendar:** adding colors to pickers day ([0e35e8e](https://gitlab.com/aa-dev/demiurgo/commit/0e35e8e178cc579a5eedaaf2e68c276431422da7))
- **calendar:** new calendar component version ([843927a](https://gitlab.com/aa-dev/demiurgo/commit/843927a06cbed6b6fc1fa714cf7359e2d424b4fc))

# [2.31.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.30.0...v2.31.0) (2024-03-13)

### Features

- **mui icons:** three shaking ([bcde3db](https://gitlab.com/aa-dev/demiurgo/commit/bcde3dbc6ea64e8955590dc0e06291a932bb4890))

# [2.30.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.29.0...v2.30.0) (2024-03-13)

### Features

- **remove illustration:** perfomance change ([dc76b04](https://gitlab.com/aa-dev/demiurgo/commit/dc76b049fd4d514fe002e8e1086007772c4522b2))

# [2.29.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.28.2...v2.29.0) (2023-12-15)

### Features

- **add imports components logic:** import for module/component ([bac9b99](https://gitlab.com/aa-dev/demiurgo/commit/bac9b99c4d639ec7182daeec4809a146550d1fa5))

## [2.28.2](https://gitlab.com/aa-dev/demiurgo/compare/v2.28.1...v2.28.2) (2023-11-23)

### Bug Fixes

- fix peer dependencies ([0031e58](https://gitlab.com/aa-dev/demiurgo/commit/0031e580db3b1ad96160ab103633444ddb519ed7))

## [2.28.1](https://gitlab.com/aa-dev/demiurgo/compare/v2.28.0...v2.28.1) (2023-11-14)

### Performance Improvements

- **perfomance bundle size:** preserve modules in building ([ecf4817](https://gitlab.com/aa-dev/demiurgo/commit/ecf4817201661e941c2a7a1ee129125b166a8397))

# [2.28.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.27.0...v2.28.0) (2023-09-14)

### Features

- change title of Select people and styles ([77bfe86](https://gitlab.com/aa-dev/demiurgo/commit/77bfe8660539b54e8a7f581450b3a35d289ba16e))
- thermometer dissabled variant ([d5a5ad1](https://gitlab.com/aa-dev/demiurgo/commit/d5a5ad1a7bcd13847a5c68ba36edd61d549c50ac))

# [2.26.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.25.2...v2.26.0) (2023-06-09)

### Features

- **carditem:** remove Components al pedo ([607bc9e](https://gitlab.com/aa-dev/demiurgo/commit/607bc9ec57ffb3ee710221f9f3219a343ac3844a))

## [2.25.2](https://gitlab.com/aa-dev/demiurgo/compare/v2.25.1...v2.25.2) (2023-06-07)

### Bug Fixes

- **modal:** fix modal full screen ([9ee6b98](https://gitlab.com/aa-dev/demiurgo/commit/9ee6b98436e738f2f78f9d26edd2249d8a7dff39))

## [2.25.1](https://gitlab.com/aa-dev/demiurgo/compare/v2.25.0...v2.25.1) (2023-06-02)

### Bug Fixes

- **valorations:** style change ([bafbf87](https://gitlab.com/aa-dev/demiurgo/commit/bafbf875580497297937dda90865c8c735a627cc))

# [2.25.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.24.0...v2.25.0) (2023-05-10)

### Bug Fixes

- **button:** fix button to receive hrefs ([6a1d8b2](https://gitlab.com/aa-dev/demiurgo/commit/6a1d8b2076c0284e48e0f4f602da8b5ed2bf7972))
- **tooltip:** style changes ([ee962bb](https://gitlab.com/aa-dev/demiurgo/commit/ee962bbfb6065dfc7bb08f22e37ee70f253e2011))

### Features

- **tooltip:** story, component and test ([2d20ce5](https://gitlab.com/aa-dev/demiurgo/commit/2d20ce5d84ad09aa07b4420fd0d70e38f1b9f3f9))

# [2.24.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.23.0...v2.24.0) (2023-05-05)

### Features

- **badge anuncio:** export badge types ([e3c4a5b](https://gitlab.com/aa-dev/demiurgo/commit/e3c4a5b58a58e86837cf2427a805de6ff6978733))
- **outlined-list:** modification in outlined list ([d160338](https://gitlab.com/aa-dev/demiurgo/commit/d16033883d04838549ae751a35a19a6276b1237f))

# [2.23.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.22.0...v2.23.0) (2023-04-19)

### Features

- **badge anuncio:** export badge types ([b53f744](https://gitlab.com/aa-dev/demiurgo/commit/b53f7445483fb4a8d5870215ab5652f722da1a7f))
- **create carditem:** add one story and test ([90e7860](https://gitlab.com/aa-dev/demiurgo/commit/90e7860e0ad987924bbe97fe4783e903af549091))

# [2.22.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.21.0...v2.22.0) (2023-04-11)

### Features

- **cardlist:** remove favorite bottom momentaly ([4b4fdb4](https://gitlab.com/aa-dev/demiurgo/commit/4b4fdb48244ece1e1798c436cc8512f5ba99eaea))

# [2.21.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.20.1...v2.21.0) (2023-03-29)

### Bug Fixes

- **small fix for listado:** small fix for listado ([3c8ce09](https://gitlab.com/aa-dev/demiurgo/commit/3c8ce09c01a0ba072e048fa4c215482262cc963f))

### Features

- **outlinedlist:** mification in outlined list styles ([5b49d54](https://gitlab.com/aa-dev/demiurgo/commit/5b49d54dad16d7060be8749b998a9854d935050f))

## [2.20.1](https://gitlab.com/aa-dev/demiurgo/compare/v2.20.0...v2.20.1) (2023-03-28)

### Bug Fixes

- **cardlist:** add change also badgeAnuncio and valoraciones ([b141d10](https://gitlab.com/aa-dev/demiurgo/commit/b141d10a4ba2f6ec8eef3753f88992d524733bf9))

# [2.20.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.19.0...v2.20.0) (2023-03-23)

### Features

- **svgs:** change in props of some svg to avoid console errors ([c749184](https://gitlab.com/aa-dev/demiurgo/commit/c749184e49745a3394d1d6cb36eb71de957564f0))

# [2.19.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.18.0...v2.19.0) (2023-03-22)

### Bug Fixes

- **input:** required props deleted ([41febf8](https://gitlab.com/aa-dev/demiurgo/commit/41febf814bf078fdb4d9560b95a95c66be42ee43))

### Features

- adding a new photo to emptystate ([bbd8cb9](https://gitlab.com/aa-dev/demiurgo/commit/bbd8cb93a770139161d40d572f67e85b22b054e9))

# [2.18.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.17.0...v2.18.0) (2023-03-16)

### Features

- **add props in component:** add style rounded and outline in items ([ccf77f0](https://gitlab.com/aa-dev/demiurgo/commit/ccf77f04a213174a0f8c43fd3221e05c77584186))
- **add variant prop to align items in container:** prop can align items to left, center or right ([492c870](https://gitlab.com/aa-dev/demiurgo/commit/492c870466963b1b0ff09a977addc5e619e02623))

# [2.17.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.16.0...v2.17.0) (2023-02-16)

### Features

- **add url for logic listado:** add url for logic listado ([d06f986](https://gitlab.com/aa-dev/demiurgo/commit/d06f986d144aca32170c3cf454416ecaf9634a78))

# [2.16.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.15.0...v2.16.0) (2023-02-16)

### Bug Fixes

- **calendar stories:** fix calendar stories by hardcode default days ([885e6fd](https://gitlab.com/aa-dev/demiurgo/commit/885e6fdb5f74dd3261b4ac7d4b9875e30e6de15b))

### Features

- **change align items of empty state component to center:** also refactoring code ([d509206](https://gitlab.com/aa-dev/demiurgo/commit/d509206d5066a7be1ae5fd17520843ea7bfa80cb))

# [2.15.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.14.0...v2.15.0) (2023-02-15)

### Features

- **add new illustration called pritinginvoice:** a necessary illustration to pdc-lite ([0d40355](https://gitlab.com/aa-dev/demiurgo/commit/0d40355213f16de957a1c79f3e0db26a0110d838))

# [2.14.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.13.2...v2.14.0) (2023-02-10)

### Features

- **scoring:** add background prop + some refactoring ([263977a](https://gitlab.com/aa-dev/demiurgo/commit/263977aa88c82cba71494eeac4ba9db9901d56f6))

## [2.13.2](https://gitlab.com/aa-dev/demiurgo/compare/v2.13.1...v2.13.2) (2023-02-06)

### Bug Fixes

- **function conditional when maxcapacity is 0:** if maxcapcity is 0 then it can be change ([163aef9](https://gitlab.com/aa-dev/demiurgo/commit/163aef9c68bbbba8e182eae25a074e1798531536))
- **update css:** update css ([405402c](https://gitlab.com/aa-dev/demiurgo/commit/405402c19425f67f875c3814b1e8cb4e7bc27874))
- **update export component:** update export component ([6014d1a](https://gitlab.com/aa-dev/demiurgo/commit/6014d1a1b3aa8d42866edbd030887258ae54acd6))

## [2.13.1](https://gitlab.com/aa-dev/demiurgo/compare/v2.13.0...v2.13.1) (2023-01-30)

### Bug Fixes

- **rebase dev:** rebase dev ([8ee6138](https://gitlab.com/aa-dev/demiurgo/commit/8ee613855f632054ec45977c27b08f60e9be9e3d))

# [2.13.0](https://gitlab.com/aa-dev/demiurgo/compare/v2.12.0...v2.13.0) (2023-01-24)

### Features

- **scoring:** add BadgeAnuncio component ([bdbacc6](https://gitlab.com/aa-dev/demiurgo/commit/bdbacc6294d2ed2320b3930488315e15df46909f))
- **scoring:** add BadgeAnuncio component ([a3d4ed7](https://gitlab.com/aa-dev/demiurgo/commit/a3d4ed764508751b9726bea738d4de35e561bb05))
