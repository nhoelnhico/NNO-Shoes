<Routes>
  <Route element={<Layout />}>
    <Route index element={<ProductListPage />} />
    <Route path="product/:slug" element={<ProductDetailPage />} />
    <Route path="cart" element={<CartPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Route>
</Routes>