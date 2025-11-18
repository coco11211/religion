module.exports = {
  appId: 'com.virtualreligionbuilder.app',
  productName: 'Virtual Religion Builder',
  directories: {
    output: 'release',
  },
  files: [
    'dist/**/*',
    'dist-electron/**/*',
    'package.json',
  ],
  win: {
    target: [
      {
        target: 'nsis',
        arch: ['x64'],
      },
    ],
    icon: 'public/icon.ico',
  },
  nsis: {
    oneClick: false,
    allowToChangeInstallationDirectory: true,
    createDesktopShortcut: true,
    createStartMenuShortcut: true,
  },
  mac: {
    target: ['dmg'],
    category: 'public.app-category.productivity',
  },
  linux: {
    target: ['AppImage'],
    category: 'Utility',
  },
}
