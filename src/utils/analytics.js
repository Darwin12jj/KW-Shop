export const trackEvent = (eventName, params = {}) => {
  if (typeof window !== 'undefined' && window.dataLayer) {
    window.dataLayer.push({
      event: eventName,
      ...params
    })
  }
}

export const trackViewItem = (product) => {
  trackEvent('view_item', {
    ecommerce: {
      items: [{
        item_id: product.id,
        item_name: product.name,
        price: product.price,
        currency: 'COP'
      }]
    }
  })
}

export const trackAddToCart = (product, quantity = 1) => {
  trackEvent('add_to_cart', {
    ecommerce: {
      items: [{
        item_id: product.id,
        item_name: product.name,
        price: product.price,
        quantity
      }]
    }
  })
}
