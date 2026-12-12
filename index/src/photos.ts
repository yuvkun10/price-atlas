export const photos: Record<
  string,
  { image: string; link: string; from: number; finishes?: Record<string, string> }
> = {
  'macbook-air': {
    image:
      'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/mac-card-40-macbook-air-202503?wid=680&hei=528&fmt=webp-alpha&qlt=90&.v=dzRRdVl2UHpmd3BrL2dpaGRDY2RKN3dnWXpNRUFSbE1veTFaYXZqWDhWZ2w2T29GWFRmcGlRaHRKa2ZZeG54SFFUcmZyeDQwOGFDYVkxdC9kdiszb1NMRFRRcGUzWDFGbjRkYUxtVktvb1kzWmNMTjc0WDlDSFFaUU5CcHRIRXk',
    link: 'https://www.apple.com/au/shop/buy-mac',
    from: 2099,
  },
  'macbook-neo': {
    image:
      'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/mac-card-40-macbook-neo-202603?wid=680&hei=528&fmt=webp-alpha&qlt=90&.v=dzRRdVl2UHpmd3BrL2dpaGRDY2RKOFVIc0pMamhtQTdJT2hNaXc2a1F5UWw2T29GWFRmcGlRaHRKa2ZZeG54SFFUcmZyeDQwOGFDYVkxdC9kdiszb1kxV3RqZm1ldVZndzNLREl1dzJwclExV1dVWXdUcFBEZ2o0Ymo3aGgzelg',
    link: 'https://www.apple.com/au/shop/buy-mac',
    from: 1049,
  },
  'macbook-pro': {
    image:
      'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/mac-card-40-macbook-pro-202610?wid=680&hei=528&fmt=webp-alpha&qlt=90&.v=dzRRdVl2UHpmd3BrL2dpaGRDY2RKN3ZOT0xqTnhHYmdPZ3VOSlF3bWlnUWw2T29GWFRmcGlRaHRKa2ZZeG54SFFUcmZyeDQwOGFDYVkxdC9kdiszb1ZUb096QXZvTUw2TVdUVFdHa0h2dmtMZ3FtUWlXSDVvbTZXUnhESWdicFk',
    link: 'https://www.apple.com/au/shop/buy-mac',
    from: 3199,
  },
  imac: {
    image:
      'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/mac-card-40-imac-202610?wid=680&hei=528&fmt=webp-alpha&qlt=90&.v=SXh2aE4zRm53L0l3NnhGK2wwZFpEeEVKVm1WTDVpTkZDRk9FYUI3UHEydWVIaXc2MEw4bkw0YWl3NVB2MlBkalhWZFNDYjladVlCSEl1WU5zVlRjVTB2WXJQWE14bFJnRWhkY2Z6SnJnbnc',
    link: 'https://www.apple.com/au/shop/buy-mac',
    from: 2399,
  },
  'mac-mini': {
    image:
      'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/mac-card-40-mac-mini-202608?wid=680&hei=528&fmt=webp-alpha&qlt=90&.v=MEl2WkNZRmkzTGhzejQ0SHE3b3FoL3h0TlU4Vkg0S1ZyaFgzclFCZ0tyOUMxQXc4S3pBZE5lUDJlTzVYSUYydHY0MVFCSUNCeVRPb2RzNGdVbXhiNTVLeC83Y05DZHpXellSZk90VkQ5VlBBcUt3Rno1cFpXTVFlbE1hRjQ0OXY',
    link: 'https://www.apple.com/au/shop/buy-mac',
    from: 1449,
  },
  'mac-studio': {
    image:
      'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/mac-card-40-mac-studio-202608?wid=680&hei=528&fmt=webp-alpha&qlt=90&.v=MEl2WkNZRmkzTGhzejQ0SHE3b3FoMkM4eUw5MkVzN0VzRlJFM0pwYUZaZkRiOENhazh5Y0NacmRZMFN0dVNvZ2tqQUNSY05Zb293eGJHTE9hUWczcnY0c1NJUDR2RWJzbm5zTUxEWVRVZUE2b3EwOXNRT0ZxRHNrTldIR2pRcUY',
    link: 'https://www.apple.com/au/shop/buy-mac',
    from: 4299,
  },
  'studio-display': {
    image:
      'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/mac-card-40-studio-display-202603?wid=680&hei=528&fmt=webp-alpha&qlt=90&.v=dVp4cllZZXF6dklEWE1MaXJrMFFsWFE1bTY0LzdtNW13TjROaDVzaTdQTGZPOGdzbXFQKzNyOVN3L2NRSHJCNUJVSEJDTjJaVG9hZXl2cCtwSG5aSitBMlI5S0tVYkZCSDc4a08rUklYMlcyMzhyY2RNOVVoNUY5MzN0ZCt0Y0Q',
    link: 'https://www.apple.com/au/shop/buy-mac',
    from: 2599,
  },
  'studio-display-xdr': {
    image:
      'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/mac-card-40-pro-display-202603?wid=680&hei=528&fmt=webp-alpha&qlt=90&.v=UlltQkFYZW9PUVNxbGJESDBPdnR0S0c1aUV5YzRFYjJ5VHRxWllYQ2k3WWw2T29GWFRmcGlRaHRKa2ZZeG54SFFUcmZyeDQwOGFDYVkxdC9kdiszb1RTbGRPREpMMmJJcUh5M21WbUVibHY4YllOb05jcnpYVjFIZmZqRkdwc0o',
    link: 'https://www.apple.com/au/shop/buy-mac',
    from: 4799,
  },
  'iphone-18-pro': {
    image:
      'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-card-40-18pro-202609?wid=680&hei=528&fmt=webp-alpha&qlt=90&.v=WVVFRzUzVk1oblJhbW9PbGNSU25jcFNJalVlVHVCTjJxZkxGR3RXNmIrUkMxQXc4S3pBZE5lUDJlTzVYSUYydHY0MVFCSUNCeVRPb2RzNGdVbXhiNXhCbWE1TGhoSFp5aDJBOWRRNHhQSXNYcGtxWkc1RWF3UDE2eUN0RXBLM0I',
    link: 'https://www.apple.com/au/shop/buy-iphone/iphone-18-pro',
    from: 2099,
  },
  'iphone-air': {
    image:
      'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-card-40-17air-202509?wid=680&hei=528&fmt=webp&qlt=90&.v=WVVFRzUzVk1oblJhbW9PbGNSU25jci9mUU0zMkc5ekxlZHFEM05NWkp3NUMxQXc4S3pBZE5lUDJlTzVYSUYydGk5SGhrZjlNVDEvQUJHaFZKbmlDaXd1QXZyUkd1TjF3TkduY3c5MTZGSFk',
    link: 'https://www.apple.com/au/shop/buy-iphone/iphone-air',
    from: 1899,
  },
  'iphone-duo': {
    image:
      'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-card-40-duo-202609?wid=680&hei=528&fmt=webp-alpha&qlt=90&.v=aVBoWWVZSU90V09DczJOYVplc1kyb2FjQU8rK09qRWFwd3p3T0J2VExhWmxyVkhwaU9zQ1BYZkxoMVlaRzFpZ1MvTzFoYldZUjdReTJKL3ZTRmw2blkrOVV6L3FCWEtxVTBuc1RwSUtWajUrYWpGdS9XeFgvbS9ITnNYOEhYaG4',
    link: 'https://www.apple.com/au/shop/buy-iphone/iphone-duo',
    from: 3499,
  },
  'iphone-17': {
    image:
      'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-card-40-17-202509?wid=680&hei=528&fmt=webp&qlt=90&.v=WVVFRzUzVk1oblJhbW9PbGNSU25jaVVYemprcUVJOVFFWHE5dFpoU3I4Sm5ML3J2aVFRb0EwSmJmUy8xMXRKRnNlcHVqbkRNcUJRcDlCTTlNKzAzbFBXc0NUZXVkT2dXaEhWWENVRDQ1SzA',
    link: 'https://www.apple.com/au/shop/buy-iphone/iphone-17',
    from: 1549,
    finishes: {
      mistblue:
        'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-17-finish-select-mistblue-202509?wid=940&hei=1112&fmt=png-alpha&.v=WGdCRlQ0YVlqbTdXTEkxRnVQb0oxaFUrdlByZTJvbHVPZlZpd2VmTDUrYjhHWUFlMUJvbytPdDJaMXVCZ3hWK3RiU3ZsS20zTE4xZTVGRXpySFRUZjluL3VnaUoydUJLUWY1MlJxVXJkdFA3WmdYdkhiLzE1WGk0ZmFHMWpqVkk',
      black:
        'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-17-finish-select-black-202509?wid=940&hei=1112&fmt=png-alpha&.v=WGdCRlQ0YVlqbTdXTEkxRnVQb0oxb2VRRjNicDE2eUYxNWtxdDZEUE9tUTZZWWVuUzd1a0I0NDBmaU1xUHlJN05iYkdTUlNaelA5cmVIcElYY3o4K1NIY0pUWEVieVJZdHMyOW9BNndwM2s2QUptcEFzMGt4cjBzMVdIazF2eXo',
      lavender:
        'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-17-finish-select-lavender-202509?wid=940&hei=1112&fmt=png-alpha&.v=WGdCRlQ0YVlqbTdXTEkxRnVQb0oxcUlHcmZkMUl0cGRrS2JXMzRCZWNFbjhHWUFlMUJvbytPdDJaMXVCZ3hWK3RiU3ZsS20zTE4xZTVGRXpySFRUZjluL3VnaUoydUJLUWY1MlJxVXJkdE9nTjBNL1BYejRqWm1odnRPTHAwVSs',
      sage: 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-17-finish-select-sage-202509?wid=940&hei=1112&fmt=png-alpha&.v=WGdCRlQ0YVlqbTdXTEkxRnVQb0oxcldEenhQbG0wTEZiekdTaVhUYlUxMTBnTDBGWXNHbUlrM3RsbnM4SEtzTzJpdkFkeXRGenVzczlmSUZMYlgrMGkraWswMHk3WFFQNitiVmp3WDlndFBQK0xXTzFLdld2ZDZlNG4xUkJENFA',
      white:
        'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-17-finish-select-white-202509?wid=940&hei=1112&fmt=png-alpha&.v=WGdCRlQ0YVlqbTdXTEkxRnVQb0oxcXFXRXVNZU9PTnQ3OTN2dlJVVVVMMDZZWWVuUzd1a0I0NDBmaU1xUHlJN05iYkdTUlNaelA5cmVIcElYY3o4K1NIY0pUWEVieVJZdHMyOW9BNndwM21rQXdpckhBZVgwUTNjSVA5bzI3LzU',
    },
  },
  'iphone-17e': {
    image:
      'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-card-40-17e-202603?wid=680&hei=528&fmt=webp&qlt=90&.v=WVVFRzUzVk1oblJhbW9PbGNSU25jcDV3bGxUYTNFRGViYzhxQm4xNjRwOWxyVkhwaU9zQ1BYZkxoMVlaRzFpZ21TR1FzNTk1RUZCQzAyT1Z6ZDV4Vkl5YnNzNGdlNDkza01Rc3NBUmw4VU0',
    link: 'https://www.apple.com/au/shop/buy-iphone/iphone-17e',
    from: 1149,
  },
  'iphone-16': {
    image:
      'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/iphone-card-40-16plus-202509?wid=680&hei=528&fmt=webp&qlt=90&.v=WVVFRzUzVk1oblJhbW9PbGNSU25jdHREbWVTOFIvR3N3WE15cm9BcW16R0YzWlhXSEg1RmRKc3RrVStnUzJ0ZFRVbGY1Uno3Zm5uM1BxeHV2clpndU1CVXFJaTdoeU1IZVpTZDQ1N05laUU',
    link: 'https://www.apple.com/au/shop/buy-iphone/iphone-16',
    from: 1349,
  },
  'ipad-pro': {
    image:
      'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/ipad-card-40-pro-202405?wid=680&hei=528&fmt=p-jpg&qlt=95&.v=aDFmUE8yL0ZIcG1CVlF3ejZoSTBUbTF4V1ZRMnQ3VUZxOW9XbE84blhkazJzUm9kdjFCbFNETWhUL0NFUjdrYUVnTTR0dy9GMG1wdkgrK3EyQ1ZzOVk5emI2RVlYSVRkMzZLOS9VQVhQeWM',
    link: 'https://www.apple.com/au/shop/buy-ipad',
    from: 1999,
  },
  'ipad-air': {
    image:
      'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/ipad-card-40-air-202405?wid=680&hei=528&fmt=p-jpg&qlt=95&.v=U0psRWR6Z2xkY3dwRTZYSCtyQXNFVzF4V1ZRMnQ3VUZxOW9XbE84blhkazJzUm9kdjFCbFNETWhUL0NFUjdrYUVnTTR0dy9GMG1wdkgrK3EyQ1ZzOWE5aFE4VmtCSkdBUVZYOWx3MEhPK1E',
    link: 'https://www.apple.com/au/shop/buy-ipad',
    from: 1249,
  },
  ipad: {
    image:
      'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/ipad-card-40-ipad-202410?wid=680&hei=528&fmt=p-jpg&qlt=95&.v=SFZodklRUStGeVJpUE9iYTA5SFFYbGwrSnJIWjJhMUN2SjF6Kysvd1dxdzgycjlDNGdlREhyeERCVjM1SXkycmorTlFRdUE1QXhRRzN4cmdvU2JhR29CQ1VSdXF0eklXUlZzZ1YxYUU2TWc',
    link: 'https://www.apple.com/au/shop/buy-ipad',
    from: 749,
  },
  'ipad-mini': {
    image:
      'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/ipad-card-40-mini-202610?wid=680&hei=528&fmt=p-jpg&qlt=95&.v=UHIxV01rbjUwVjBNQVFBY1BPS295Z2tDVFRsc2ZXNFNreHNvZDk5d0tiNDgycjlDNGdlREhyeERCVjM1SXkycnd5VzZZQnVZUm5KTFRwT3RVWXNtbC9CTGV3QmpVa3VORllHS0hieHNyb3c',
    link: 'https://www.apple.com/au/shop/buy-ipad',
    from: 1099,
  },
  'apple-watch': {
    image:
      'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/watch-card-40-s12-202609?wid=680&hei=528&fmt=webp&qlt=90&.v=RGt6QnVpU0piVDZnRHZnWmNNbHB2NkUvZmwxQzRBSDRvOXBHMCtHWVFhSm5ML3J2aVFRb0EwSmJmUy8xMXRKRmRQTVRRcUZQRzVTQzVPMFdqVi83a1ZXWEsxRWhXdWJ3QmR2YTBrak8rTXc',
    link: 'https://www.apple.com/au/shop/buy-watch',
    from: 649,
  },
  'apple-watch-se': {
    image:
      'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/watch-card-40-se-202609_GEO_AU?wid=680&hei=528&fmt=webp&qlt=90&.v=dFQyNjEycitpbFBFNXA5RHpaQjc1bC9oMUpSUE1aOE1hMEtVbW5xaFpRQWw2T29GWFRmcGlRaHRKa2ZZeG54SDl4VGJTa0Z6K25XajlIZ3dxUWxxaFlaR0ZGZGU5bWdZKzdiVC9xZVJEa1U',
    link: 'https://www.apple.com/au/shop/buy-watch',
    from: 399,
  },
  'apple-watch-ultra': {
    image:
      'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/watch-card-40-ultra4-202609_GEO_AU?wid=680&hei=528&fmt=webp&qlt=90&.v=Yldjd2t3Ymo3YVZBc2hwblI4VFkzaVhGVDZBd0Y1SDRQTWp4VElHT3Q5UmVWR0JCV3licnFNdUl3OTBmOTBKVHBYNFV6MCt4dmpqaHhjYWJ5K2hsUlMzdGRlbHg2Um9FSkN0Y0R3TjdhTTNuTzk0Tk5vMEsrVjRKdHJ0bU5oVno',
    link: 'https://www.apple.com/au/shop/buy-watch',
    from: 1180,
  },
};
