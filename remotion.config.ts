import path from 'path';
import { Config } from '@remotion/cli/config';
import { enableTailwind } from '@remotion/tailwind';

Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(80);
Config.setCodec('h264');
Config.setAudioCodec('aac');
Config.setBrowserExecutable('/usr/bin/chromium');
Config.setConcurrency(1);
Config.setDisableSharedMemoryCapture(true);
Config.setChromiumFlags({
  'no-sandbox': true,
  'disable-setuid-sandbox': true,
  'disable-dev-shm-usage': true,
  'disable-gpu': true,
  'no-zygote': true,
});

Config.overrideFfmpegCommand(({ args }) => {
  const newArgs = [...args];
  const lastIndex = newArgs.length - 1;
  newArgs.splice(lastIndex, 0, '-threads', '1', '-x264-params', 'threads=1:lookahead_threads=1');
  return newArgs;
});

Config.overrideWebpackConfig((currentConfiguration) => {
  const withTailwind = enableTailwind(currentConfiguration);
  return {
    ...withTailwind,
    devtool: false,
    resolve: {
      ...withTailwind.resolve,
      alias: {
        ...(withTailwind.resolve?.alias ?? {}),
        '@': path.resolve(process.cwd(), 'src'),
      },
    },
    optimization: {
      ...withTailwind.optimization,
      minimize: false,
    },
  };
});
