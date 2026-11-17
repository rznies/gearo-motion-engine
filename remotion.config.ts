import { Config } from '@remotion/cli/config';
import { enableTailwind } from '@remotion/tailwind';

Config.setVideoImageFormat('jpeg');
Config.setCodec('h264');
Config.setAudioCodec('aac');
Config.setChromiumOpenGlRenderer('angle');
Config.setConcurrency(4);

Config.overrideWebpackConfig((currentConfiguration) => {
  return enableTailwind(currentConfiguration);
});
