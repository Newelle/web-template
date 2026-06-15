export function createImagePreview(file, urlApi = URL) {
  if (!file?.type?.startsWith("image/")) {
    throw new TypeError("请选择图片文件");
  }

  return urlApi.createObjectURL(file);
}
