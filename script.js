let v = localStorage.getItem('vCount') ? parseInt(localStorage.getItem('vCount')) + 1 : 1;
localStorage.setItem('vCount', v);
document.getElementById('vCount').innerText = v;

const today = new Date().getDay();
const todaySchedule = document.querySelector(`.hours-popover [data-day="${today}"]`);
if (todaySchedule) {
    todaySchedule.classList.add('today');
    document.getElementById('todayHours').innerText = `Today ${todaySchedule.lastElementChild.innerText}`;
}

function tab(id, el) {
    document.querySelectorAll('.sec').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    document.querySelectorAll('.link').forEach(l => l.classList.remove('active'));
    if (el) el.classList.add('active');
}

const carDetails = {
    'Toyota Land Cruiser 300': {
        image: 'Cars imgs/Tayota img (3).jpg',
        images: [
            'Cars imgs/Tayota img (3).jpg',
            'Cars imgs/toyota-land-cruiser-ax-g-selection-2008-152712065.webp',
            'Cars imgs/toyota-land-cruiser-gxr-4-5l-v8-diesel-2019-model-year-white-color-exterior-view-6-large.webp'
        ],
        price: 'PKR 1,20,00,000',
        engine: '3.5L twin-turbo V6',
        transmission: '10-speed automatic',
        drivetrain: 'Full-time 4WD',
        dealer: 'Toyota Central, Karachi',
        employee: 'Abdullah Awan',
        contact: '+92 300 1122334',
        location: 'Toyota Central, Shahrah-e-Faisal, Karachi',
        features: ['Multi-Terrain Select', 'Crawl Control', 'Downhill Assist Control']
    },
    'Mercedes-AMG G 63': {
        image: 'Cars imgs/Mercedes img .webp',
        images: [
            'Cars imgs/Mercedes img .webp',
            'Cars imgs/mercedes-g-63-blue-1.png',
            'Cars imgs/mercedes-g-63-blue-2.jpg'
        ],
        price: 'PKR 8.5 Crore',
        engine: '4.0L twin-turbo V8',
        transmission: 'AMG SPEEDSHIFT TCT 9-speed automatic',
        drivetrain: 'AMG Performance 4MATIC 4WD',
        dealer: 'Mercedes-Benz, Islamabad',
        employee: 'Shahbaz Khan',
        contact: '+92 301 2233445',
        location: 'Mercedes-Benz Center, Blue Area, Islamabad',
        features: ['Three differential locks', 'AMG adaptive suspension', 'Terrain driving modes']
    },
    'Ford F-150 Raptor': {
        image: 'Cars imgs/Ford img  (2).jpg',
        images: [
             'Cars imgs/Ford img  (2).jpg',
            'Cars imgs/images (4).jpg',
            'Cars imgs/images (5).jpg'
        ],
        price: 'PKR 8,400,000',
        engine: '3.5L twin-turbo EcoBoost V6',
        transmission: '10-speed automatic',
        drivetrain: '4x4',
        dealer: 'Ford, Islamabad',
        employee: 'Nathan Ithel',
        contact: '+92 302 3344556',
        location: 'Ford Motors Showroom, G-9, Islamabad',
        features: ['FOX Racing Shox', 'Terrain Management System', 'Selectable drive modes']
    },
    'Toyota Corolla': {
        image: 'Cars imgs/download.jpg',
        images: [
            'Cars imgs/download.jpg',
             'Cars imgs/images (6).jpg',
             'Cars imgs/images (7).jpg'
        ],
        price: 'PKR 2,500,000',
        engine: '1.8L 4-cylinder petrol (variant-dependent)',
        transmission: 'CVT automatic (variant-dependent)',
        drivetrain: 'Front-wheel drive',
        dealer: 'Toyota Central, Karachi',
        employee: 'Sara William',
        contact: '+92 303 4455667',
        location: 'Toyota Central, Rashid Minhas Road, Karachi',
        features: ['ABS with brake assist', 'Dual airbags', 'Air conditioning and power accessories']
    },
    'Range Rover': {
        image: 'Cars imgs/front-left-side-47.avif',
        images: [
             'Cars imgs/front-left-side-47.avif',
             'Cars imgs/images (3).jpg',
             'Cars imgs/img.webp'
        ],
        price: 'PKR 15 Crore',
        engine: 'Engine options vary by model year and trim',
        transmission: 'Automatic (specification varies by trim)',
        drivetrain: 'All-wheel drive',
        dealer: 'Land Rover, Lahore',
        employee: 'Shahzad Abbas ',
        contact: '+92 304 5566778',
        location: 'Land Rover Showroom, Gulberg III, Lahore',
        features: ['Terrain Response system', 'Air suspension', 'Hill Descent Control']
    },
    'Honda Civic': {
        image: 'Cars imgs/images (1).jpg',
        images: [
            'Cars imgs/images (1).jpg',
            'Cars imgs/honda.jpg',
            'Cars imgs/maxresdefault.jpg',
            'Cars imgs/images (8).jpg'
        ],
        price: 'PKR 3,000,000',
        engine: '1.5L turbocharged 4-cylinder (variant-dependent)',
        transmission: 'CVT automatic',
        drivetrain: 'Front-wheel drive',
        dealer: 'Honda, Karachi',
        employee: 'Waqas Abbas',
        contact: '+92 305 6677889',
        location: 'Honda Point, Clifton, Karachi',
        features: ['Honda Sensing driver-assist features (trim-dependent)', 'Multi-angle rear camera', 'Touchscreen infotainment']
    },
    'Mitsubishi Pajero': {
        image: 'Cars imgs/images (2).jpg',
        images: [
              'Cars imgs/images (2).jpg',
              'Cars imgs/Rear_.jpg',
              'Cars imgs/images (9).jpg'
        ],
        price: 'PKR 4,000,000',
        engine: 'Engine options vary by generation and trim',
        transmission: 'Manual or automatic, depending on variant',
        drivetrain: 'Four-wheel drive with Super Select system (variant-dependent)',
        dealer: 'Mitsubishi, Multan',
        employee: 'Hanameel Asif',
        contact: '+92 306 7788990',
        location: 'Mitsubishi Motors, Bosan Road, Multan',
        features: ['Selectable 4WD modes', 'Low-range gearing', 'Rugged off-road suspension']
    },
    'Hyundai Sonata': {
        image: 'Cars imgs/images.jpg',
        images: [
            'Cars imgs/images.jpg',
            'Cars imgs/images (10).jpg',
            'Cars imgs/images (11).jpg'
        ],
        price: 'PKR 6,500,000',
        engine: '2.5L 4-cylinder petrol (market/trim-dependent)',
        transmission: '8-speed automatic (variant-dependent)',
        drivetrain: 'Front-wheel drive',
        dealer: 'Hyundai, Karachi',
        employee: 'Daim Waqas',
        contact: '+92 307 8899001',
        location: 'Hyundai Nishat, Shahra-e-Faisal, Karachi',
        features: ['Driver-assistance features (trim-dependent)', 'Touchscreen infotainment', 'Dual-zone climate control']
    },
    'Rolls Royce Phantom': {
        image: 'Cars imgs/2018-rolls-royce-phantom.jpg',
        images: [
            'Cars imgs/2018-rolls-royce-phantom.jpg',
            'Cars imgs/images (12).jpg',
            'Cars imgs/images (13).jpg'
        ],
        price: 'PKR 25 Crore',
        engine: '6.75L twin-turbocharged V12 petrol',
        transmission: '8-speed automatic',
        drivetrain: 'Rear-wheel drive',
        dealer: 'Rolls-Royce Motor Cars',
        employee: 'Kaif Awan',
        contact: '+92 300 7648259',
        location: 'North Nazimabad, Karachi',
        features: ['Automatic self-closing doors', 'Starlight headliner', 'Bespoke leather and wood interior', 'Silent rear-hinged coach doors', 'Night Vision and adaptive cruise control']
    },
    'KIA Sportage': {
        image: 'Cars imgs/images (15).jpg',
        images: [
            'Cars imgs/images (15).jpg',
            'Cars imgs/images (14).jpg',
            'Cars imgs/images (16).jpg'
        ],
        price: 'PKR 1.25 Crore',
        engine: '2.0L petrol or 1.6L turbo petrol (variant-dependent)',
        transmission: '6-speed or 7-speed automatic (variant-dependent)',
        drivetrain: 'Front-wheel drive or all-wheel drive (variant-dependent)',
        dealer: 'KIA Lucky Motors',
        employee: 'Ali Hassan',
        contact: '+92 300 1234567',
        location: 'KIA Lucky Motors, Karachi',
        features: ['Smart Power Tailgate', 'Panoramic sunroof', '10.25-inch touchscreen infotainment', 'Apple CarPlay and Android Auto', 'Advanced driver-assistance systems']
    }
};

document.querySelectorAll('.vehicle-cell').forEach(cell => {
    const image = cell.querySelector('.vehicle-thumb');
    const model = image ? image.alt : '';
    const car = carDetails[model];
    if (!car) return;

    cell.tabIndex = 0;
    if (!cell.querySelector('.vehicle-name')) {
        const name = document.createElement('span');
        name.className = 'vehicle-name';
        name.innerText = model;
        Array.from(cell.childNodes).forEach(node => {
            if (node.nodeType === Node.TEXT_NODE) node.remove();
        });
        cell.appendChild(name);
    }

    const tooltip = document.createElement('div');
    tooltip.className = 'vehicle-tooltip';
    tooltip.innerHTML =
        `<strong>${model}</strong>` +
        `<span><b>Price:</b> ${car.price}</span>` +
        `<span><b>Engine:</b> ${car.engine}</span>` +
        `<span><b>Dealer:</b> ${car.dealer}</span>` +
        `<span><b>Executive:</b> ${car.employee}</span>` +
        `<span><b>Contact:</b> ${car.contact}</span>` +
        `<span><b>Location:</b> ${car.location}</span>`;
    cell.appendChild(tooltip);
});

function popup(model) {
    const car = carDetails[model];
    document.getElementById('mTitle').innerText = model;
    const image = document.getElementById('mImage');
    const thumbnails = document.getElementById('mThumbnails');
    const images = car.images || [car.image];

    function showImage(src, alt, activeButton) {
        image.src = src;
        image.alt = alt;
        thumbnails.querySelectorAll('button').forEach(button => button.classList.remove('active'));
        if (activeButton) activeButton.classList.add('active');
    }

    thumbnails.replaceChildren();
    images.forEach((src, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.setAttribute('aria-label', `View image ${index + 1} of ${model}`);
        const thumb = document.createElement('img');
        thumb.src = src;
        thumb.alt = `${model} image ${index + 1}`;
        button.appendChild(thumb);
        button.addEventListener('mouseenter', () => showImage(src, `${model} image ${index + 1}`, button));
        button.addEventListener('click', () => showImage(src, `${model} image ${index + 1}`, button));
        thumbnails.appendChild(button);
    });

    showImage(images[0], model, thumbnails.firstElementChild);
    document.getElementById('mPrice').innerText = car.price;

    const specs = document.getElementById('mSpecs');
    specs.replaceChildren();
    [
        ['Engine', car.engine],
        ['Transmission', car.transmission],
        ['Drivetrain', car.drivetrain],
        ['Dealer', car.dealer]
    ].forEach(([label, value]) => {
        const term = document.createElement('dt');
        term.innerText = label;
        const detail = document.createElement('dd');
        detail.innerText = value;
        specs.append(term, detail);
    });

    const features = document.getElementById('mFeatures');
    features.replaceChildren();
    car.features.forEach(feature => {
        const item = document.createElement('li');
        item.innerText = feature;
        features.appendChild(item);
    });

    const employeeCard = document.getElementById('mSeller');
    employeeCard.replaceChildren();

    const sellerTitle = document.createElement('h3');
    sellerTitle.innerText = 'Vehicle Sales Executive';
    employeeCard.appendChild(sellerTitle);

    [
        ['Employee', car.employee],
        ['Contact Number', car.contact],
        ['Location', car.location]
    ].forEach(([label, value]) => {
        const row = document.createElement('div');
        row.className = 'seller-row';

        const labelElement = document.createElement('span');
        labelElement.className = 'seller-label';
        labelElement.innerText = label;

        const valueElement = document.createElement('strong');
        valueElement.className = 'seller-value';
        if (label === 'Contact Number') {
            const phoneLink = document.createElement('a');
            phoneLink.href = `tel:${value.replace(/[^\d+]/g, '')}`;
            phoneLink.innerText = value;
            phoneLink.style.color = '#c40606';
            valueElement.appendChild(phoneLink);
        } else {
            valueElement.innerText = value;
        }

        row.append(labelElement, valueElement);
        employeeCard.appendChild(row);
    });

    document.getElementById('modal').style.display = 'block';
}

let loc = "Detecting location...";
if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
        p => loc = `Lat: ${p.coords.latitude.toFixed(2)}, Long: ${p.coords.longitude.toFixed(2)}`,
        () => loc = "Location denied"
    );
}

setInterval(() => {
    let d = new Date();
    document.getElementById('tick').innerText = 
        `Welcome to AutoDrive Car Portal! | Date: ${d.toLocaleDateString()} | Time: ${d.toLocaleTimeString()} | Location: ${loc}`;
}, 1000);
