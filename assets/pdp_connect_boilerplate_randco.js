window.__WWAI__ = window.__WWAI__ || {};
  
// Environment + Mode Config
// Use metafield-based subscription in sandbox/local
window.__WWAI__.useMockSubscription = true;

// Options: "local" | "sandbox" | "prod"
window.__WWAI__.deployMode = "local";

// Enables dev/debugger mode, values are dev, prod
window.__WWAI__.MODE = "prod";

// Controls Liquid-product rendering
window.__WWAI__.RENDER_WITH_LIQUID = true;

// Which connector to use for hydration
window.__WWAI__.CONNECTOR_TYPE = "shopify";

// Enable logging for grid height debugging
window.__WWAI__.heightEqualizeLogging = true;

// Currency Config
// Active currency from Shopify
window.__WWAI__.CURRENCY = Shopify.currency.active;

// Currency conversion factor
window.__WWAI__.CURRENCY_FACTOR = 0.01;

// Product mapping object
window.__WWAI__.JS_PRODUCT_MAPPING_OBJECT = {};

// Product group config
window.__WWAI__.WWAI_PRODUCT_GROUP_CONFIG = {
  "shopify-section-randco-collection-grid": {
    "defaults": {
      "pricingConfig": {
        "discountPercent": 0,
        "subscriptionDiscountPercent": 0,
        "defaultSubscriptionOption": null,
        "useVariantCompareAtPriceForSubscription": true,
        "discountCodeToApply": [],
        "roundDiscount": true,
        "addOffSuffixToDiscount": false
      },
      "uxConfig": {
        "variantOptionRemovePrefix": "Every",
        "defaultPurchaseType": "onetime",
        "imageCarouselConfig": {
          "useCustomImages": false
        },
        "variantUXConfig": {
          "hideSingleLengthVariants": false,
          "onlyShowVariantsWithLabelContains": null,
          "refreshUxOnVariantChange": true
        },
        "preAddToCartFlowConfig": {
          "journeyType": "overlay",
          "overlayContents": [],
          "postSelectionAction": "na",
          "postSelectionActionParams": {
            "custom_url": null,
            "redirect_variant_options": null
          }
        }
      },
      "flowConfig": {
        "destination": "side-cart",
        "loader": "add-to-cart-submit-button",
        "showSuccessNotification": false,
        "showErrorNotification": false,
        "sideCartLabel": "",
        "successNotificationMessage": "✅ Added to cart!",
        "errorNotificationMessage": "Oops, couldn't add item.",
        "notificationOptions": {
          "backgroundColor": "#E8DDFA",
          "textColor": "#000000",
          "borderColor": "transparent",
          "fontFamily": "sans-serif"
        }
      }
    },
    "dart-pomade-stick": {
      "pricingConfig": null,
      "uxConfig": null,
      "flowConfig": null,
      "variantDispatchConfig": {
        "defaultProduct": "dart-pomade-stick",
        "defaultVariantOption1": "0.5 OZ",
        "defaultVariantOption2": null,
        "defaultVariantOption3": null,
        "allProducts": "dart-pomade-stick",
        "allOptions": {
          "option1": "0.5 OZ",
          "option2": "",
          "option3": ""
        }
      }
    },
    "outer-space-flexible-hairspray": {
      "pricingConfig": null,
      "uxConfig": null,
      "flowConfig": null,
      "variantDispatchConfig": {
        "defaultProduct": "outer-space-flexible-hairspray",
        "defaultVariantOption1": "9.5 OZ",
        "defaultVariantOption2": null,
        "defaultVariantOption3": null,
        "allProducts": "outer-space-flexible-hairspray",
        "allOptions": {
          "option1": "9.5 OZ",
          "option2": "",
          "option3": ""
        }
      }
    },
    "television-perfect-hair-shampoo-conditioner-set": {
      "pricingConfig": null,
      "uxConfig": null,
      "flowConfig": null,
      "variantDispatchConfig": {
        "defaultProduct": "television-perfect-hair-shampoo-conditioner-set",
        "defaultVariantOption1": "SH + CO Set",
        "defaultVariantOption2": null,
        "defaultVariantOption3": null,
        "allProducts": "television-perfect-hair-shampoo-conditioner-set",
        "allOptions": {
          "option1": "SH + CO Set",
          "option2": "",
          "option3": ""
        }
      }
    },
    "zig-zag-root-teasing-texture-spray": {
      "pricingConfig": null,
      "uxConfig": null,
      "flowConfig": null,
      "variantDispatchConfig": {
        "defaultProduct": "zig-zag-root-teasing-texture-spray",
        "defaultVariantOption1": "5 OZ",
        "defaultVariantOption2": null,
        "defaultVariantOption3": null,
        "allProducts": "zig-zag-root-teasing-texture-spray",
        "allOptions": {
          "option1": "5 OZ",
          "option2": "",
          "option3": ""
        }
      }
    },
    "dallas-thickening-spray": {
      "pricingConfig": null,
      "uxConfig": null,
      "flowConfig": null,
      "variantDispatchConfig": {
        "defaultProduct": "dallas-thickening-spray",
        "defaultVariantOption1": "8.5 OZ",
        "defaultVariantOption2": null,
        "defaultVariantOption3": null,
        "allProducts": "dallas-thickening-spray",
        "allOptions": {
          "option1": "8.5 OZ",
          "option2": "",
          "option3": ""
        }
      }
    },
    "dallas-biotin-thickening-conditioner": {
      "pricingConfig": null,
      "uxConfig": null,
      "flowConfig": null,
      "variantDispatchConfig": {
        "defaultProduct": "dallas-biotin-thickening-conditioner",
        "defaultVariantOption1": "8.5 OZ",
        "defaultVariantOption2": null,
        "defaultVariantOption3": null,
        "allProducts": "dallas-biotin-thickening-conditioner",
        "allOptions": {
          "option1": "8.5 OZ",
          "option2": "",
          "option3": ""
        }
      }
    },
    "badlands-dry-shampoo-paste-wwai": {
      "pricingConfig": null,
      "uxConfig": null,
      "flowConfig": null,
      "variantDispatchConfig": {
        "defaultProduct": "badlands-dry-shampoo-paste-wwai",
        "defaultVariantOption1": "2.2 OZ",
        "defaultVariantOption2": null,
        "defaultVariantOption3": null,
        "allProducts": "badlands-dry-shampoo-paste-wwai",
        "allOptions": {
          "option1": "2.2 OZ",
          "option2": "",
          "option3": ""
        }
      }
    },
    "candy-stripe-detangling-spray-wwai": {
      "pricingConfig": null,
      "uxConfig": null,
      "flowConfig": null,
      "variantDispatchConfig": {
        "defaultProduct": "candy-stripe-detangling-spray-wwai",
        "defaultVariantOption1": "8.5 OZ",
        "defaultVariantOption2": null,
        "defaultVariantOption3": null,
        "allProducts": "candy-stripe-detangling-spray-wwai",
        "allOptions": {
          "option1": "8.5 OZ",
          "option2": "",
          "option3": ""
        }
      }
    }
  }
};

// Variant overrides
window.__WWAI__.WWAI_PRODUCT_VARIANT_OVERRIDES = {
  "shopify-section-randco-collection-grid": {
    "dart-pomade-stick": {
      "dart-pomade-stick": {
        "0.5 OZ": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        }
      }
    },
    "outer-space-flexible-hairspray": {
      "outer-space-flexible-hairspray": {
        "9.5 OZ": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        }
      }
    },
    "television-perfect-hair-shampoo-conditioner-set": {
      "television-perfect-hair-shampoo-conditioner-set": {
        "SH + CO Set": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        }
      }
    },
    "zig-zag-root-teasing-texture-spray": {
      "zig-zag-root-teasing-texture-spray": {
        "5 OZ": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        }
      }
    },
    "dallas-thickening-spray": {
      "dallas-thickening-spray": {
        "8.5 OZ": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        }
      }
    },
    "dallas-biotin-thickening-conditioner": {
      "dallas-biotin-thickening-conditioner": {
        "8.5 OZ": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        }
      }
    },
    "badlands-dry-shampoo-paste-wwai": {
      "badlands-dry-shampoo-paste-wwai": {
        "2.2 OZ": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        }
      }
    },
    "candy-stripe-detangling-spray-wwai": {
      "candy-stripe-detangling-spray-wwai": {
        "8.5 OZ": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        }
      }
    }
  }
};

// Labeled images
window.__WWAI__.WWAI_LABELED_IMAGES = {};

// Action buttons
window.__WWAI__.ACTION_BUTTONS = {};
