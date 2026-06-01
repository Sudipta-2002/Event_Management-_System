export function formatPackage(packageDoc) {
  const item = packageDoc.toObject ? packageDoc.toObject() : packageDoc

  return {
    ...item,
    id: String(item._id),
    _id: undefined,
    __v: undefined,
  }
}

export function formatBooking(bookingDoc) {
  const item = bookingDoc.toObject ? bookingDoc.toObject() : bookingDoc
  const packageId = item.packageId?._id || item.packageId
  const user = item.user?._id || item.user

  return {
    ...item,
    id: item.bookingCode,
    user: user ? String(user) : undefined,
    packageId: packageId ? String(packageId) : '',
    _id: undefined,
    __v: undefined,
  }
}
