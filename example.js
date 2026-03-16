app.get('/books', (req, res) => {
  let result = [...books];

  const { search, sort, order, minPrice, maxPrice } = req.query;

  // search category
  if (search) {
    result = result.filter(b =>
      b.category.toLowerCase().includes(search.toLowerCase())
    );
  }

  // price มากกว่า
  if (minPrice) {
    result = result.filter(b => b.price >= Number(minPrice));
  }

  // price น้อยกว่า
  if (maxPrice) {
    result = result.filter(b => b.price <= Number(maxPrice));
  }

  // sort
  if (sort) {
    result.sort((a, b) => {
      if (order === 'desc') {
        return b[sort] > a[sort] ? 1 : -1;
      }
      return a[sort] > b[sort] ? 1 : -1;
    });
  }

  const bookList = result.map(book => ({
    id: book.id,
    name: book.name,
    category: book.category,
    priceDisplay: `฿${book.price}`
  }));

  res.status(200).json(bookList);
});