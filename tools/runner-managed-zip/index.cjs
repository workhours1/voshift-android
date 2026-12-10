// The release runner supplies the JDK and Android SDK. Bubblewrap's automatic
// installation path must not download and unpack ZIPs on a signing runner.
module.exports = function extractZip(_archive, _options, callback) {
  queueMicrotask(() => callback(new Error("Configure the runner's installed JDK and Android SDK before running Bubblewrap.")));
};
