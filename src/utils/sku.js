export const findSku = (skus, colorId, sizeId) => {
  return skus.find(sku => sku.colorId === colorId && sku.sizeId === sizeId);
};

export const getAvailableSizes = (skus, colorId, sizes) => {
  const availableSkus = skus.filter(sku => sku.colorId === colorId && sku.stock > 0);
  return sizes.filter(size => availableSkus.some(sku => sku.sizeId === size.id));
};

export const isSkuInStock = (skus, colorId, sizeId) => {
  const sku = findSku(skus, colorId, sizeId);
  return sku ? sku.stock > 0 : false;
};

