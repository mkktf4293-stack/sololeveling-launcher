const { DistributionAPI } = require('helios-core/common')

const ConfigManager = require('./configmanager')

// Old WesterosCraft url.
// exports.REMOTE_DISTRO_URL = 'http://mc.westeroscraft.com/WesterosCraftLauncher/distribution.json'
// ▼ distribution.json 을 올린 주소로 바꿔주세요 (make-distribution.bat 의 BASE_URL + distribution.json)
exports.REMOTE_DISTRO_URL = 'https://YOUR_GITHUB_ID.github.io/sololeveling-launcher-files/distribution.json'

const api = new DistributionAPI(
    ConfigManager.getLauncherDirectory(),
    null, // Injected forcefully by the preloader.
    null, // Injected forcefully by the preloader.
    exports.REMOTE_DISTRO_URL,
    false
)

exports.DistroAPI = api