window.routes = {
    cart_add_url: "/cart/add",
    cart_change_url: "/cart/change",
    cart_update_url: "/cart/update",
    cart_url: "/cart",
    predictive_search_url: "/search/suggest"
};

console.log('heelo');

class WWAIvariantSelects extends HTMLElement {
    constructor() {
      super();
      this.addEventListener('change', this.onVariantChange);
  
      this.productFormSelector = `product-form--${this.dataset.section}--${this.dataset.pid}`;
      this.priceSelector = `price--${this.dataset.section}--${this.dataset.pid}`;
    }
  
    onVariantChange() {
      this.updateOptions();
      this.updateMasterId();
      this.toggleAddButton(true, '', false);
      this.updateVariantStatuses();
      this.updateComplementaryProductCheckbox();
  
      if (!this.currentVariant) {
        this.toggleAddButton(true, '', true);
        this.setUnavailable();
      } else {
        this.toggleAddButton(false, '', true);
        this.updateVariantInput();
        this.renderProductCard();
      }
    }
  
    updateComplementaryProductCheckbox() {    
      this.complementaryProductCheckbox = this.closest('[data-selector="wwai-product-card"]')?.querySelector('[type="checkbox"][name="id"]'); 
      if (!this.complementaryProductCheckbox) return;
  
      this.complementaryProductCheckbox?.classList.remove('hidden');
      if (!this.currentVariant?.available) {
        this.complementaryProductCheckbox.classList.add('hidden');
      }
  
      this.complementaryProductCheckbox.value = this.currentVariant.id;
      this.complementaryProductCheckbox.dataset.price = this.currentVariant.price;
    }
  
    updateOptions() {
      this.options = Array.from(this.querySelectorAll('select'), (select) => select.value);
    }
  
    updateMasterId() {
      this.currentVariant = this.getVariantData()?.find((variant) => {
        return variant.options.every((option, index) => this.options[index] === option);
      });
    }
  
    updateVariantInput() {
      const productForms = document.querySelectorAll('#' + this.productFormSelector);
      productForms.forEach((productForm) => {
        const input = productForm.querySelector('input[name="id"]');
        if (input) input.value = this.currentVariant.id;
      });
    }

    updateProductCard(oldProductCard, newProductCard ) {
      const elements = ['product_price', 'product_compare_price', 'product_discount_tag_text', 'option-selected-value', 'product_atc_button_text'];
      elements.forEach(id => {
       oldProductCard.querySelector(`[data-wwai-element-id="${id}"]`).textContent = 
         newProductCard.querySelector(`[data-wwai-element-id="${id}"]`).textContent;
      });
      
      const oldPicture = oldProductCard.querySelector('picture');
      const newPicture = newProductCard.querySelector('picture');
      const oldImageClass = oldPicture.querySelector('[data-wwai-element-id="product_image"]').className;
      const newPictureClone = newPicture.cloneNode(true);
      newPictureClone.querySelector('[data-wwai-element-id="product_image"]').className = oldImageClass;
      oldPicture.parentNode.replaceChild(newPictureClone, oldPicture);
    }
  
    async renderProductCard() {
      const productCard = this.closest('wwai-product-card');
      if (!productCard) return;
  
      const sectionId = productCard.dataset.sectionId;
      const productHandle = productCard.dataset.productHandle;
      const templateParam = this.closest('multi-product-form') ? 'card-complementary' : 'card';
      const variantUrl = `/products/${productHandle}?view=${templateParam}&variant=${this.currentVariant.id}&section=${sectionId}`;
    
      try {
        const response = await fetch(variantUrl);
        const responseText = await response.text();
        const html = new DOMParser().parseFromString(responseText, 'text/html');
        const responseCard = html.querySelector('wwai-product-card');
  
        if (responseCard) {
          // productCard.innerHTML = responseCard.innerHTML;
          this.updateProductCard(productCard, responseCard);
          productCard.dispatchEvent(new CustomEvent('wwai-variant:change', {
            detail: { variant: this.currentVariant },
            bubbles: true
          }));
        }
      } catch (error) {
        console.error('Error updating product card:', error);
      }
    }
  
    updateVariantStatuses() {
      const selectedOption = this.querySelector(':checked');
      if (!selectedOption) return;
  
      const selectedOptionOneVariants = this.variantData.filter(variant => 
        variant.option1 === selectedOption.value
      );
      
      const inputWrappers = [...this.querySelectorAll('.product-form__input')];
      inputWrappers.forEach((option, index) => {
        if (index === 0) return;
        const optionInputs = [...option.querySelectorAll('input[type="radio"], option')];
        const previousOptionSelected = inputWrappers[index - 1].querySelector(':checked')?.value;
        const availableOptionInputsValue = selectedOptionOneVariants
          .filter(variant => variant.available && variant[`option${index}`] === previousOptionSelected)
          .map(variantOption => variantOption[`option${index + 1}`]);
        this.setInputAvailability(optionInputs, availableOptionInputsValue);
      });
    }
  
    setInputAvailability(listOfOptions, listOfAvailableOptions) {
      listOfOptions.forEach(input => {
        if (listOfAvailableOptions.includes(input.getAttribute('value'))) {
          input.innerText = input.getAttribute('value');
        } else {
          const unavailableText = window.variantStrings?.unavailable_with_option?.replace('[value]', input.getAttribute('value')) || input.getAttribute('value');
          input.innerText = unavailableText;
        }
      });
    }
  
    toggleAddButton(disable = true, text, modifyClass = true) {
      const productForm = document.getElementById(this.productFormSelector);
      if (!productForm) return;
      const addButton = productForm.querySelector('[name="add"]');
      const addButtonText = productForm.querySelector('[name="add"] > span');
      if (!addButton) return;
  
      if (disable) {
        addButton.setAttribute('disabled', 'disabled');
        if (text) addButtonText.textContent = text;
      } else {
        addButton.removeAttribute('disabled');
        addButtonText.textContent = window.variantStrings?.addToCart || this.closest('wwai-product-card').querySelector('.atc-text').textContent || 'Add to cart';
      }
    }
  
    setUnavailable() {
      const button = document.getElementById(this.productFormSelector);
      if (!button) return;
      
      const addButton = button.querySelector('[name="add"]');
      const addButtonText = button.querySelector('[name="add"] > span');
      const price = document.getElementById(this.priceSelector);
  
      if (!addButton) return;
      addButtonText.textContent = window.variantStrings?.unavailable || 'Unavailable';
      if (price) price.classList.add('visibility-hidden');
    }
  
    getVariantData() {
      this.variantData = this.variantData || JSON.parse(this.querySelector('[type="application/json"]')?.textContent || '[]');
      return this.variantData;
    }
  }
  
  class WWAIvariantRadios extends WWAIvariantSelects {
    constructor() {
      super();
    }
  
    setInputAvailability(listOfOptions, listOfAvailableOptions) {
      listOfOptions.forEach(input => {
        if (listOfAvailableOptions.includes(input.getAttribute('value'))) {
          input.classList.remove('disabled');
        } else {
          input.classList.add('disabled');
        }
      });
    }
  
    updateOptions() {
      const fieldsets = Array.from(this.querySelectorAll('fieldset'));
      this.options = fieldsets.map((fieldset) => {
        const checkedInput = fieldset.querySelector('input:checked');
        return checkedInput ? checkedInput.value : '';
      }).filter(Boolean);
    }
  }
  
  class ProductCard extends HTMLElement {
    constructor() {
      super();
      this.variantChangeHandler = this.handleVariantChange.bind(this);
      this.wwaiVariantChangeHandler = this.handleWWAIVariantChange.bind(this);
    }
  
    connectedCallback() {
      this.initializeEventListeners();
      this.initializeVariantData();
    }
  
    disconnectedCallback() {
      this.removeEventListeners();
    }
  
    initializeEventListeners() {
      this.addEventListener('change', this.variantChangeHandler);
      this.addEventListener('wwai-variant:change', this.mMVariantChangeHandler);
      document.addEventListener('variant:change', (event) => {
        if (event.detail?.variant && this.contains(event.target)) {
          this.updateProductCard(event.detail.variant);
        }
      });
    }
  
    removeEventListeners() {
      this.removeEventListener('change', this.variantChangeHandler);
      this.removeEventListener('wwai-variant:change', this.mMVariantChangeHandler);
    }
  
    initializeVariantData() {
      const variantDataScript = this.querySelector('[data-variant-json]');
      if (variantDataScript) {
        try {
          this.variantData = JSON.parse(variantDataScript.textContent);
        } catch (e) {
          console.error('Error parsing variant data:', e);
        }
      }
    }
  
    async handleVariantChange(event) {
      const target = event.target;
      if (!target.matches('select[data-variant-select]') && !target.matches('input[type="radio"][name^="option-"]')) {
        return;
      }
  
      const selectedOptions = [];
      const optionSelectors = [
        'select[data-variant-select]',
        'input[type="radio"][name^="option-"]:checked'
      ];
  
      optionSelectors.forEach(selector => {
        this.querySelectorAll(selector).forEach(select => {
          if (select.value) selectedOptions.push(select.value);
        });
      });
  
      const selectedVariant = this.variantData?.find(variant => 
        variant.options.every((option, index) => option === selectedOptions[index])
      );
  
      if (selectedVariant) {
        await this.updateProductCard(selectedVariant);
      }
    }
  
    handleWWAIVariantChange(event) {
      if (event.detail?.variant) {
        this.updateProductCard(event.detail.variant);
      }
    }
  
    async updateProductCard(variant) {
      if (!variant) return;
  
      const productHandle = this.dataset.productHandle;
      const sectionId = this.dataset.sectionId;
      const templateParam = this.closest('multi-product-form') ? 'card-complementary' : 'card';
      const variantUrl = `/products/${productHandle}?view=${templateParam}&variant=${variant.id}&section=${sectionId}`;
  
      try {
        this.classList.add('is-loading');
        const response = await fetch(variantUrl);
        if (!response.ok) throw new Error('Network response was not ok');
        
        const responseText = await response.text();
        const html = new DOMParser().parseFromString(responseText, 'text/html');
        const responseCard = html.querySelector('wwai-product-card');
  
        if (responseCard) {
          const formData = this.getFormData();
          this.innerHTML = responseCard.innerHTML;
          this.initializeWWAIVariantComponents();
          this.setFormData(formData);
          
          this.dispatchEvent(new CustomEvent('variant:change', { 
            detail: { 
              variant,
              productHandle,
              sectionId
            },
            bubbles: true 
          }));
        }
      } catch (error) {
        console.error('Error updating product card:', error);
      } finally {
        this.classList.remove('is-loading');
      }
    }
  
    initializeWWAIVariantComponents() {
      const wwaiVariantSelects = this.querySelector('wwai-variant-selects');
      if (wwaiVariantSelects && window.WWAIvariantSelects) {
        new window.WWAIvariantSelects(wwaiVariantSelects);
      }
  
      const wwaiVariantRadios = this.querySelector('wwai-variant-radios');
      if (wwaiVariantRadios && window.WWAIvariantRadios) {
        new window.WWAIvariantRadios(wwaiVariantRadios);
      }
    }
  
    getFormData() {
      const formData = {};
      const form = this.querySelector('form');
      if (form) {
        new FormData(form).forEach((value, key) => {
          formData[key] = value;
        });
      }
      return formData;
    }
  
    setFormData(formData) {
      Object.entries(formData).forEach(([key, value]) => {
        const input = this.querySelector(`[name="${key}"]`);
        if (input) {
          if (input.type === 'checkbox' || input.type === 'radio') {
            input.checked = input.value === value;
          } else {
            input.value = value;
          }
        }
      });
    }
  }
  
  // Register custom elements
  if (!customElements.get('wwai-product-card')) {
    customElements.define('wwai-product-card', ProductCard);
  }
  
  if (!customElements.get('wwai-variant-selects')) {
    customElements.define('wwai-variant-selects', WWAIvariantSelects);
  }
  
  if (!customElements.get('wwai-variant-radios')) {
    customElements.define('wwai-variant-radios', WWAIvariantRadios);
  }
  
  // Make available globally
  window.WWAIvariantSelects = WWAIvariantSelects;
  window.WWAIvariantRadios = WWAIvariantRadios;
  
  // Initialize product cards
  function initializeProductCards() {
    document.querySelectorAll('wwai-product-card:not([data-initialized])').forEach(card => {
      card.setAttribute('data-initialized', 'true');
      new ProductCard();
    });
  }
  
  // Initialize on page load
  document.addEventListener('DOMContentLoaded', initializeProductCards);
  
  // Initialize dynamically added product cards
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.addedNodes.length) {
        initializeProductCards();
      }
    });
  });
  
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });


  if (!customElements.get('product-form')) {
    customElements.define(
      'product-form',
      class ProductForm extends HTMLElement {
        constructor() {
          super();
  
          this.form = this.querySelector('form');
          this.form.querySelector('[name=id]').disabled = false;
          this.form.addEventListener('submit', this.onSubmitHandler.bind(this));
          this.cart = document.querySelector('cart-notification') || document.querySelector('cart-drawer');
          this.submitButton = this.querySelector('[type="submit"]');
  
          if (document.querySelector('cart-drawer')) this.submitButton.setAttribute('aria-haspopup', 'dialog');
  
          this.hideErrors = this.dataset.hideErrors === 'true';
        }
  
        onSubmitHandler(evt) {
          evt.preventDefault();
          if (this.submitButton.getAttribute('aria-disabled') === 'true') return;
  
          this.handleErrorMessage();
  
          this.submitButton.setAttribute('aria-disabled', true);
          this.submitButton.classList.add('loading');
          this.querySelector('.loading-overlay__spinner').classList.remove('hidden');
  
          const config = fetchConfig('javascript');
          config.headers['X-Requested-With'] = 'XMLHttpRequest';
          delete config.headers['Content-Type'];
  
          const formData = new FormData(this.form);
          if (this.cart) {
            formData.append(
              'sections',
              this.cart.getSectionsToRender().map((section) => section.id)
            );
            formData.append('sections_url', window.location.pathname);
            this.cart.setActiveElement(document.activeElement);
          }
          config.body = formData;
  
          fetch(`${routes.cart_add_url}`, config)
            .then((response) => response.json())
            .then((response) => {
              if (response.status) {
                publish(PUB_SUB_EVENTS.cartError, {
                  source: 'product-form',
                  productVariantId: formData.get('id'),
                  errors: response.errors || response.description,
                  message: response.message,
                });
                this.handleErrorMessage(response.description);
  
                const soldOutMessage = this.submitButton.querySelector('.sold-out-message');
                if (!soldOutMessage) return;
                this.submitButton.setAttribute('aria-disabled', true);
                this.submitButton.querySelector('span').classList.add('hidden');
                soldOutMessage.classList.remove('hidden');
                this.error = true;
                return;
              } else if (!this.cart) {
                //window.location = window.routes.cart_url;
                return;
              }
  
              if (!this.error)
                publish(PUB_SUB_EVENTS.cartUpdate, { source: 'product-form', productVariantId: formData.get('id'), cartData: response });
              this.error = false;
              const quickAddModal = this.closest('quick-add-modal');
              if (quickAddModal) {
                document.body.addEventListener(
                  'modalClosed',
                  () => {
                    setTimeout(() => {
                      this.cart.renderContents(response);
                    });
                  },
                  { once: true }
                );
                quickAddModal.hide(true);
              } else {
                this.cart.renderContents(response);
              }
            })
            .catch((e) => {
              console.error(e);
            })
            .finally(() => {
              this.submitButton.classList.remove('loading');
              if (this.cart && this.cart.classList.contains('is-empty')) this.cart.classList.remove('is-empty');
              if (!this.error) this.submitButton.removeAttribute('aria-disabled');
              this.querySelector('.loading-overlay__spinner').classList.add('hidden');
            });
        }
  
        handleErrorMessage(errorMessage = false) {
          if (this.hideErrors) return;
  
          this.errorMessageWrapper =
            this.errorMessageWrapper || this.querySelector('.product-form__error-message-wrapper');
          if (!this.errorMessageWrapper) return;
          this.errorMessage = this.errorMessage || this.errorMessageWrapper.querySelector('.product-form__error-message');
  
          this.errorMessageWrapper.toggleAttribute('hidden', !errorMessage);
  
          if (errorMessage) {
            this.errorMessage.textContent = errorMessage;
          }
        }
      }
    );
  }
  


  function debounce(fn, wait) {
    let t;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn.apply(this, args), wait);
    };
  }
  
  function throttle(fn, delay) {
    let lastCall = 0;
    return function (...args) {
      const now = new Date().getTime();
      if (now - lastCall < delay) {
        return;
      }
      lastCall = now;
      return fn(...args);
    };
  }
  
  function fetchConfig(type = 'json') {
    return {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: `application/${type}` },
    };
  }