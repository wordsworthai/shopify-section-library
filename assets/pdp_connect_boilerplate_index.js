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
window.__WWAI__.JS_PRODUCT_MAPPING_OBJECT = {
  "television-perfect-hair-shampoo-conditioner-set": {
    "television-perfect-hair-shampoo-conditioner-set": "television-perfect-hair-shampoo-conditioner-set"
  },
  "zig-zag-root-teasing-texture-spray": {
    "zig-zag-root-teasing-texture-spray": "zig-zag-root-teasing-texture-spray"
  },
  "dallas-thickening-spray": {
    "dallas-thickening-spray": "dallas-thickening-spray"
  },
  "candy-stripe-detangling-spray-wwai": {
    "candy-stripe-detangling-spray-wwai": "candy-stripe-detangling-spray-wwai"
  },
  "dallas-biotin-thickening-conditioner": {
    "dallas-biotin-thickening-conditioner": "dallas-biotin-thickening-conditioner"
  },
  "natural-laundry-stain-remover-wwai-1": {
    "natural-laundry-stain-remover-wwai-1": "natural-laundry-stain-remover-wwai-1"
  },
  "dose-for-your-liver-copy": {
    "16oz": "dose-for-your-liver-copy",
    "2oz": "dose-for-your-liver-copy"
  }
};

// Product group config
window.__WWAI__.WWAI_PRODUCT_GROUP_CONFIG = {
  "shopify-section-dridriss_pdp": {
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
    "major-fade-solution-system": {
      "pricingConfig": null,
      "uxConfig": null,
      "flowConfig": null,
      "variantDispatchConfig": {
        "defaultProduct": "major-fade-solution-system",
        "defaultVariantOption1": "Default Title",
        "defaultVariantOption2": null,
        "defaultVariantOption3": null,
        "allProducts": "major-fade-solution-system",
        "allOptions": {
          "option1": "Default Title",
          "option2": "",
          "option3": ""
        }
      }
    }
  },
  "shopify-section-drmtlgy_collection_grid": {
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
    "spf-undereye-corrector-fair": {
      "pricingConfig": null,
      "uxConfig": null,
      "flowConfig": null,
      "variantDispatchConfig": {
        "defaultProduct": "Fair",
        "defaultVariantOption1": "__wwai_first__",
        "defaultVariantOption2": null,
        "defaultVariantOption3": null,
        "allProducts": "Fair | Medium | Tan | Deep",
        "allOptions": {
          "option1": "__wwai_first__",
          "option2": "",
          "option3": ""
        }
      }
    },
    "brightening-eye-masks": {
      "pricingConfig": null,
      "uxConfig": null,
      "flowConfig": null,
      "variantDispatchConfig": {
        "defaultProduct": "brightening-eye-masks",
        "defaultVariantOption1": "Default Title",
        "defaultVariantOption2": null,
        "defaultVariantOption3": null,
        "allProducts": "brightening-eye-masks",
        "allOptions": {
          "option1": "Default Title",
          "option2": "",
          "option3": ""
        }
      }
    },
    "lip-silk-spf-40": {
      "pricingConfig": null,
      "uxConfig": null,
      "flowConfig": null,
      "variantDispatchConfig": {
        "defaultProduct": "lip-silk-spf-40",
        "defaultVariantOption1": "Soft",
        "defaultVariantOption2": null,
        "defaultVariantOption3": null,
        "allProducts": "lip-silk-spf-40",
        "allOptions": {
          "option1": "Soft | Bold",
          "option2": "",
          "option3": ""
        }
      }
    },
    "age-reversal-eye-cream": {
      "pricingConfig": null,
      "uxConfig": null,
      "flowConfig": null,
      "variantDispatchConfig": {
        "defaultProduct": "age-reversal-eye-cream",
        "defaultVariantOption1": "Default Title",
        "defaultVariantOption2": null,
        "defaultVariantOption3": null,
        "allProducts": "age-reversal-eye-cream",
        "allOptions": {
          "option1": "Default Title",
          "option2": "",
          "option3": ""
        }
      }
    }
  },
  "shopify-section-base_atc_checkout": {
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
    "2-5-bird-and-trout": {
      "pricingConfig": null,
      "uxConfig": null,
      "flowConfig": null,
      "variantDispatchConfig": {
        "defaultProduct": "2-5-bird-and-trout",
        "defaultVariantOption1": "Huckleberry",
        "defaultVariantOption2": null,
        "defaultVariantOption3": null,
        "allProducts": "2-5-bird-and-trout",
        "allOptions": {
          "option1": "Huckleberry | Sunburst | Shoshone | Lichen | Ironwood",
          "option2": "",
          "option3": ""
        }
      }
    }
  },
  "shopify-section-nwkw-collection-grid": {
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
    "g-fusion-7-teton-edge-santoku": {
      "pricingConfig": null,
      "uxConfig": null,
      "flowConfig": null,
      "variantDispatchConfig": {
        "defaultProduct": "g-fusion-7-teton-edge-santoku",
        "defaultVariantOption1": "Huckleberry",
        "defaultVariantOption2": null,
        "defaultVariantOption3": null,
        "allProducts": "g-fusion-7-teton-edge-santoku",
        "allOptions": {
          "option1": "Huckleberry | Cadet | Shoshone | Sunburst | Peacock | Lichen | Sherwood | Black | Ironwood | Miyuki",
          "option2": "",
          "option3": ""
        }
      }
    },
    "elk-antler-santoku": {
      "pricingConfig": null,
      "uxConfig": null,
      "flowConfig": null,
      "variantDispatchConfig": {
        "defaultProduct": "elk-antler-santoku",
        "defaultVariantOption1": "Default Title",
        "defaultVariantOption2": null,
        "defaultVariantOption3": null,
        "allProducts": "elk-antler-santoku",
        "allOptions": {
          "option1": "Default Title",
          "option2": "",
          "option3": ""
        }
      }
    },
    "the-yellowstone-bbq": {
      "pricingConfig": null,
      "uxConfig": null,
      "flowConfig": null,
      "variantDispatchConfig": {
        "defaultProduct": "the-yellowstone-bbq",
        "defaultVariantOption1": "Default Title",
        "defaultVariantOption2": null,
        "defaultVariantOption3": null,
        "allProducts": "the-yellowstone-bbq",
        "allOptions": {
          "option1": "Default Title",
          "option2": "",
          "option3": ""
        }
      }
    },
    "8-chef-knife": {
      "pricingConfig": null,
      "uxConfig": null,
      "flowConfig": null,
      "variantDispatchConfig": {
        "defaultProduct": "8-chef-knife",
        "defaultVariantOption1": "Cadet",
        "defaultVariantOption2": null,
        "defaultVariantOption3": null,
        "allProducts": "8-chef-knife",
        "allOptions": {
          "option1": "Cadet | Peacock | Huckleberry | Sunburst | Shoshone | Lichen | Sherwood | Black | Ironwood | Miyuki",
          "option2": "",
          "option3": ""
        }
      }
    },
    "g-fusion-9-chef-knife": {
      "pricingConfig": null,
      "uxConfig": null,
      "flowConfig": null,
      "variantDispatchConfig": {
        "defaultProduct": "g-fusion-9-chef-knife",
        "defaultVariantOption1": "Shoshone",
        "defaultVariantOption2": null,
        "defaultVariantOption3": null,
        "allProducts": "g-fusion-9-chef-knife",
        "allOptions": {
          "option1": "Shoshone | Huckleberry | Lichen | Cadet | Peacock | Ironwood | Sunburst | Sherwood | Black | Miyuki",
          "option2": "",
          "option3": ""
        }
      }
    },
    "8-western-chef-knife": {
      "pricingConfig": null,
      "uxConfig": null,
      "flowConfig": null,
      "variantDispatchConfig": {
        "defaultProduct": "8-western-chef-knife",
        "defaultVariantOption1": "Lichen",
        "defaultVariantOption2": null,
        "defaultVariantOption3": null,
        "allProducts": "8-western-chef-knife",
        "allOptions": {
          "option1": "Lichen | Sunburst | Huckleberry | Peacock | Shoshone | Cadet | Black | Ironwood | Miyuki",
          "option2": "",
          "option3": ""
        }
      }
    }
  },
  "shopify-section-nwkw-collection-grid-2": {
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
    "g-fusion-7-teton-edge-santoku": {
      "pricingConfig": null,
      "uxConfig": null,
      "flowConfig": null,
      "variantDispatchConfig": {
        "defaultProduct": "g-fusion-7-teton-edge-santoku",
        "defaultVariantOption1": "Huckleberry",
        "defaultVariantOption2": null,
        "defaultVariantOption3": null,
        "allProducts": "g-fusion-7-teton-edge-santoku",
        "allOptions": {
          "option1": "Huckleberry | Cadet | Shoshone | Sunburst | Peacock | Lichen | Sherwood | Black | Ironwood | Miyuki",
          "option2": "",
          "option3": ""
        }
      }
    },
    "g-fusion-steak-knife": {
      "pricingConfig": null,
      "uxConfig": null,
      "flowConfig": null,
      "variantDispatchConfig": {
        "defaultProduct": "g-fusion-steak-knife",
        "defaultVariantOption1": "Ironwood",
        "defaultVariantOption2": null,
        "defaultVariantOption3": null,
        "allProducts": "g-fusion-steak-knife",
        "allOptions": {
          "option1": "Ironwood | Miyuki | Peacock | Lichen | Huckleberry | Cadet | Black | Sunburst | Shoshone",
          "option2": "",
          "option3": ""
        }
      }
    },
    "g-fusion-3-paring-knife": {
      "pricingConfig": null,
      "uxConfig": null,
      "flowConfig": null,
      "variantDispatchConfig": {
        "defaultProduct": "g-fusion-3-paring-knife",
        "defaultVariantOption1": "Sunburst",
        "defaultVariantOption2": null,
        "defaultVariantOption3": null,
        "allProducts": "g-fusion-3-paring-knife",
        "allOptions": {
          "option1": "Sunburst | Black | Cadet | Peacock | Shoshone | Lichen | Huckleberry | Sherwood | Ironwood | Miyuki",
          "option2": "",
          "option3": ""
        }
      }
    },
    "8-chef-knife": {
      "pricingConfig": null,
      "uxConfig": null,
      "flowConfig": null,
      "variantDispatchConfig": {
        "defaultProduct": "8-chef-knife",
        "defaultVariantOption1": "Cadet",
        "defaultVariantOption2": null,
        "defaultVariantOption3": null,
        "allProducts": "8-chef-knife",
        "allOptions": {
          "option1": "Cadet | Peacock | Huckleberry | Sunburst | Shoshone | Lichen | Sherwood | Black | Ironwood | Miyuki",
          "option2": "",
          "option3": ""
        }
      }
    }
  },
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
    }
  },
  "shopify-section-puracy_main_product": {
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
    "natural-laundry-stain-remover-wwai-1": {
      "pricingConfig": null,
      "uxConfig": null,
      "flowConfig": null,
      "variantDispatchConfig": {
        "defaultProduct": "natural-laundry-stain-remover-wwai-1",
        "defaultVariantOption1": "Unscented",
        "defaultVariantOption2": "Travel",
        "defaultVariantOption3": null,
        "allProducts": "natural-laundry-stain-remover-wwai-1",
        "allOptions": {
          "option1": "Unscented",
          "option2": "Travel | Travel (Pack of 2) | Standard | Standard (Pack of 2) | Standard & Refill | Refill | Refill (Pack of 2)",
          "option3": ""
        }
      }
    }
  },
  "shopify-section-drmtlgy_main_product": {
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
    "spf-undereye-corrector-fair": {
      "pricingConfig": null,
      "uxConfig": null,
      "flowConfig": null,
      "variantDispatchConfig": {
        "defaultProduct": "Fair",
        "defaultVariantOption1": "__wwai_first__",
        "defaultVariantOption2": null,
        "defaultVariantOption3": null,
        "allProducts": "Fair | Medium | Tan | Deep",
        "allOptions": {
          "option1": "__wwai_first__",
          "option2": "",
          "option3": ""
        }
      }
    }
  },
  "shopify-section-dose_main_product": {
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
    "dose-for-your-liver-copy": {
      "pricingConfig": null,
      "uxConfig": null,
      "flowConfig": null,
      "variantDispatchConfig": {
        "defaultProduct": "16oz",
        "defaultVariantOption1": "3 Pack",
        "defaultVariantOption2": null,
        "defaultVariantOption3": null,
        "allProducts": "16oz | 2oz",
        "allOptions": {
          "option1": "3 Pack | 6 Pack | 24 Pack",
          "option2": "",
          "option3": ""
        }
      }
    }
  }
};

// Variant overrides
window.__WWAI__.WWAI_PRODUCT_VARIANT_OVERRIDES = {
  "shopify-section-dridriss_pdp": {
    "major-fade-solution-system": {
      "major-fade-solution-system": {
        "Default Title": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        }
      }
    }
  },
  "shopify-section-drmtlgy_collection_grid": {
    "spf-undereye-corrector-fair": {
      "Fair": {
        "__wwai_first__": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        }
      },
      "Medium": {
        "__wwai_first__": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        }
      },
      "Tan": {
        "__wwai_first__": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        }
      },
      "Deep": {
        "__wwai_first__": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        }
      }
    },
    "brightening-eye-masks": {
      "brightening-eye-masks": {
        "Default Title": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        }
      }
    },
    "lip-silk-spf-40": {
      "lip-silk-spf-40": {
        "Soft": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Bold": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        }
      }
    },
    "age-reversal-eye-cream": {
      "age-reversal-eye-cream": {
        "Default Title": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        }
      }
    }
  },
  "shopify-section-base_atc_checkout": {
    "2-5-bird-and-trout": {
      "2-5-bird-and-trout": {
        "Huckleberry": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Sunburst": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Shoshone": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Lichen": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Ironwood": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        }
      }
    }
  },
  "shopify-section-nwkw-collection-grid": {
    "g-fusion-7-teton-edge-santoku": {
      "g-fusion-7-teton-edge-santoku": {
        "Huckleberry": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Cadet": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Shoshone": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Sunburst": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Peacock": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Lichen": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Sherwood": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Black": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Ironwood": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Miyuki": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        }
      }
    },
    "elk-antler-santoku": {
      "elk-antler-santoku": {
        "Default Title": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        }
      }
    },
    "the-yellowstone-bbq": {
      "the-yellowstone-bbq": {
        "Default Title": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        }
      }
    },
    "8-chef-knife": {
      "8-chef-knife": {
        "Cadet": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Peacock": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Huckleberry": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Sunburst": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Shoshone": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Lichen": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Sherwood": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Black": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Ironwood": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Miyuki": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        }
      }
    },
    "g-fusion-9-chef-knife": {
      "g-fusion-9-chef-knife": {
        "Shoshone": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Huckleberry": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Lichen": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Cadet": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Peacock": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Ironwood": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Sunburst": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Sherwood": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Black": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Miyuki": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        }
      }
    },
    "8-western-chef-knife": {
      "8-western-chef-knife": {
        "Lichen": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Sunburst": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Huckleberry": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Peacock": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Shoshone": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Cadet": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Black": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Ironwood": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Miyuki": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        }
      }
    }
  },
  "shopify-section-nwkw-collection-grid-2": {
    "g-fusion-7-teton-edge-santoku": {
      "g-fusion-7-teton-edge-santoku": {
        "Huckleberry": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Cadet": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Shoshone": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Sunburst": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Peacock": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Lichen": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Sherwood": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Black": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Ironwood": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Miyuki": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        }
      }
    },
    "g-fusion-steak-knife": {
      "g-fusion-steak-knife": {
        "Ironwood": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Miyuki": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Peacock": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Lichen": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Huckleberry": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Cadet": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Black": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Sunburst": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Shoshone": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        }
      }
    },
    "g-fusion-3-paring-knife": {
      "g-fusion-3-paring-knife": {
        "Sunburst": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Black": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Cadet": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Peacock": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Shoshone": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Lichen": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Huckleberry": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Sherwood": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Ironwood": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Miyuki": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        }
      }
    },
    "8-chef-knife": {
      "8-chef-knife": {
        "Cadet": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Peacock": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Huckleberry": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Sunburst": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Shoshone": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Lichen": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Sherwood": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Black": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Ironwood": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Miyuki": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        }
      }
    }
  },
  "shopify-section-randco-collection-grid": {
    "badlands-dry-shampoo-paste-wwai": {
      "badlands-dry-shampoo-paste-wwai": {
        "2.2 OZ": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        }
      }
    },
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
    "candy-stripe-detangling-spray-wwai": {
      "candy-stripe-detangling-spray-wwai": {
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
    }
  },
  "shopify-section-puracy_main_product": {
    "natural-laundry-stain-remover-wwai-1": {
      "natural-laundry-stain-remover-wwai-1": {
        "Unscented | Travel": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Unscented | Travel (Pack of 2)": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Unscented | Standard": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Unscented | Standard (Pack of 2)": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Unscented | Standard & Refill": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Unscented | Refill": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "Unscented | Refill (Pack of 2)": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        }
      }
    }
  },
  "shopify-section-drmtlgy_main_product": {
    "spf-undereye-corrector-fair": {
      "Fair": {
        "__wwai_first__": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        }
      },
      "Medium": {
        "__wwai_first__": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        }
      },
      "Tan": {
        "__wwai_first__": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        }
      },
      "Deep": {
        "__wwai_first__": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        }
      }
    }
  },
  "shopify-section-dose_main_product": {
    "dose-for-your-liver-copy": {
      "16oz": {
        "3 Pack": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        },
        "6 Pack": {
          "customMediaLabel": null,
          "redirectToMediaIndex": null,
          "customLabelText": {}
        }
      },
      "2oz": {
        "24 Pack": {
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
