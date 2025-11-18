// script.js - Main JavaScript functionality for CustomKicks

// Lightbox Gallery Functionality
class GalleryLightbox {
    constructor() {
        this.lightbox = this.createLightbox();
        this.currentIndex = 0;
        this.images = [];
        this.init();
    }

    createLightbox() {
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <span class="lightbox-close">&times;</span>
                <img src="" alt="" class="lightbox-image">
                <button class="lightbox-prev">&#10094;</button>
                <button class="lightbox-next">&#10095;</button>
            </div>
        `;
        document.body.appendChild(lightbox);
        return lightbox;
    }

    init() {
        // Get all gallery images
        this.images = Array.from(document.querySelectorAll('.SneakerGallery img'));
        
        // Add click event to each image
        this.images.forEach((img, index) => {
            img.addEventListener('click', () => {
                this.open(index);
            });
        });

        // Lightbox controls
        this.lightbox.querySelector('.lightbox-close').addEventListener('click', () => this.close());
        this.lightbox.querySelector('.lightbox-prev').addEventListener('click', () => this.prev());
        this.lightbox.querySelector('.lightbox-next').addEventListener('click', () => this.next());
        
        // Close on background click
        this.lightbox.addEventListener('click', (e) => {
            if (e.target === this.lightbox) this.close();
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (this.lightbox.style.display === 'flex') {
                if (e.key === 'Escape') this.close();
                if (e.key === 'ArrowLeft') this.prev();
                if (e.key === 'ArrowRight') this.next();
            }
        });
    }

    open(index) {
        this.currentIndex = index;
        this.updateImage();
        this.lightbox.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    close() {
        this.lightbox.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    prev() {
        this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
        this.updateImage();
    }

    next() {
        this.currentIndex = (this.currentIndex + 1) % this.images.length;
        this.updateImage();
    }

    updateImage() {
        const img = this.lightbox.querySelector('.lightbox-image');
        img.src = this.images[this.currentIndex].src;
        img.alt = this.images[this.currentIndex].alt;
    }
}

// Interactive Map
function initMap() {
    // This would be replaced with actual Google Maps API implementation
    const mapContainer = document.createElement('div');
    mapContainer.id = 'store-location-map';
    mapContainer.innerHTML = `
        <div class="map-placeholder">
            <h3>Our Store Location</h3>
            <p>📍 123 Sneaker Street, Fashion District</p>
            <p>📍 Johannesburg, South Africa</p>
            <div class="map-fallback">
                <p>Interactive map would display here with Google Maps API</p>
                <p>Features: Location pin, directions, store hours</p>
            </div>
        </div>
    `;
    
    // Add map to contact page
    const contactForm = document.querySelector('form');
    if (contactForm) {
        contactForm.parentNode.insertBefore(mapContainer, contactForm);
    }
}

// Form Validation
class FormValidator {
    constructor(formId) {
        this.form = document.getElementById(formId);
        this.fields = this.form.querySelectorAll('input, textarea, select');
        this.init();
    }

    init() {
        this.form.addEventListener('submit', (e) => this.validateForm(e));
        
        // Real-time validation
        this.fields.forEach(field => {
            field.addEventListener('blur', () => this.validateField(field));
            field.addEventListener('input', () => this.clearError(field));
        });
    }

    validateField(field) {
        this.clearError(field);
        
        const value = field.value.trim();
        const fieldName = field.name || field.type;

        // Required fields
        if (field.hasAttribute('required') && !value) {
            this.showError(field, `${this.getFieldName(field)} is required`);
            return false;
        }

        // Email validation
        if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                this.showError(field, 'Please enter a valid email address');
                return false;
            }
        }

        // Phone validation
        if (field.name === 'phone' && value) {
            const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
            if (!phoneRegex.test(value)) {
                this.showError(field, 'Please enter a valid phone number');
                return false;
            }
        }

        return true;
    }

    validateForm(e) {
        e.preventDefault();
        let isValid = true;

        this.fields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });

        if (isValid) {
            this.submitForm();
        }
    }

    showError(field, message) {
        field.classList.add('error');
        let errorElement = field.parentNode.querySelector('.error-message');
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            field.parentNode.appendChild(errorElement);
        }
        errorElement.textContent = message;
    }

    clearError(field) {
        field.classList.remove('error');
        const errorElement = field.parentNode.querySelector('.error-message');
        if (errorElement) {
            errorElement.remove();
        }
    }

    getFieldName(field) {
        const label = field.parentNode.querySelector('label');
        return label ? label.textContent.replace(':', '') : field.name;
    }

    submitForm() {
        // Simulate form submission
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData);
        
        console.log('Form submitted:', data);
        
        // Show success message
        this.showSuccess('Thank you! Your message has been sent successfully.');
        this.form.reset();
    }

    showSuccess(message) {
        const successElement = document.createElement('div');
        successElement.className = 'success-message';
        successElement.textContent = message;
        successElement.style.cssText = `
            background: #d4edda;
            color: #155724;
            padding: 12px;
            border-radius: 4px;
            margin: 10px 0;
            border: 1px solid #c3e6cb;
        `;
        
        this.form.parentNode.insertBefore(successElement, this.form);
        
        setTimeout(() => {
            successElement.remove();
        }, 5000);
    }
}

// Search Functionality
class ContentSearch {
    constructor() {
        this.searchInput = document.createElement('input');
        this.searchInput.type = 'search';
        this.searchInput.placeholder = 'Search sneakers, services...';
        this.searchInput.className = 'search-input';
        
        this.init();
    }

    init() {
        // Add search to navigation
        const nav = document.querySelector('.navbar ul');
        if (nav) {
            const searchItem = document.createElement('li');
            searchItem.appendChild(this.searchInput);
            nav.appendChild(searchItem);
            
            this.searchInput.addEventListener('input', (e) => this.performSearch(e.target.value));
        }
    }

    performSearch(query) {
        const results = this.searchContent(query.toLowerCase());
        this.displayResults(results, query);
    }

    searchContent(query) {
        if (!query) return [];

        const content = {
            pages: [
                { title: 'Custom Air Force 1', page: 'gallery', description: 'Custom painted Air Force 1 sneakers' },
                { title: 'Sneaker Restoration', page: 'services', description: 'Professional sneaker cleaning and restoration' },
                { title: 'Limited Editions', page: 'gallery', description: 'Limited edition custom sneakers' },
                { title: 'Custom Jordan 1', page: 'gallery', description: 'Hand-painted Jordan 1 custom designs' }
            ],
            services: [
                'Custom Painting', 'Sneaker Cleaning', 'Sole Restoration', 'Custom Design'
            ]
        };

        return [
            ...content.pages.filter(item => 
                item.title.toLowerCase().includes(query) || 
                item.description.toLowerCase().includes(query)
            ),
            ...content.services.filter(service => 
                service.toLowerCase().includes(query)
            ).map(service => ({ title: service, page: 'services', description: `${service} services` }))
        ];
    }

    displayResults(results, query) {
        // Remove existing results
        const existingResults = document.querySelector('.search-results');
        if (existingResults) existingResults.remove();

        if (!query) return;

        const resultsContainer = document.createElement('div');
        resultsContainer.className = 'search-results';
        
        if (results.length === 0) {
            resultsContainer.innerHTML = `<p>No results found for "${query}"</p>`;
        } else {
            resultsContainer.innerHTML = `
                <h4>Search Results for "${query}"</h4>
                ${results.map(result => `
                    <div class="search-result-item">
                        <h5>${result.title}</h5>
                        <p>${result.description}</p>
                        <a href="./${result.page}.html">View</a>
                    </div>
                `).join('')}
            `;
        }

        this.searchInput.parentNode.appendChild(resultsContainer);
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize lightbox gallery
    if (document.querySelector('.SneakerGallery')) {
        new GalleryLightbox();
    }

    // Initialize maps
    if (document.querySelector('form')) {
        initMap();
    }

    // Initialize form validation
    const forms = document.querySelectorAll('form');
    forms.forEach((form, index) => {
        form.id = `form-${index}`;
        new FormValidator(form.id);
    });

    // Initialize search
    new ContentSearch();

    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});