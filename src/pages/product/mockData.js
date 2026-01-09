// Product Module Master Data & Mock Data

export const PRODUCT_MASTER_DATA = {
    categories: ['Pesticide', 'Fertilizer', 'Seed', 'Tool', 'Growth Promoter'],
    subCategories: {
        'Pesticide': ['Insecticide', 'Fungicide', 'Herbicide', 'Bactericide'],
        'Fertilizer': ['Nitrate', 'Phosphate', 'Potash', 'NPK'],
        'Seed': ['Hybrid', 'OPV', 'Research'],
        'Tool': ['Sprayer', 'Pruner', 'Digger'],
        'Growth Promoter': ['Bio-Stimulant', 'Hormones', 'Micro-nutrients']
    },
    technicals: [
        'Humic Acid 98%',
        'Emamectin Benzoate 5% SG',
        'Gibberellic Acid 0.001% L',
        'Chlorpyrifos 20% EC',
        'Fipronil 5% SC'
    ],
    crops: ['Wheat', 'Rice', 'Maize', 'Soybean', 'Cotton', 'Mustard', 'Chilli', 'Tomato'],
    pests: {
        insect: ['Aphids', 'Worms', 'Beetles', 'Mites', 'Thrips', 'Stem Borer'],
        fungus: ['Blast', 'Blight', 'Rust', 'Mildew', 'Rot', 'Leaf Spot'],
        weed: ['Grass', 'Broadleaf', 'Sedge', 'Phalaris minor', 'Parthenium']
    },
    skus: [
        { id: 1, label: '1 Kg - Pouch' },
        { id: 2, label: '500 gm - Pouch' },
        { id: 3, label: '250 gm - Pouch' },
        { id: 4, label: '100 gm - Pouch' },
        { id: 5, label: '1 Ltr - Bottle' },
        { id: 6, label: '500 ml - Bottle' },
        { id: 7, label: '250 ml - Bottle' },
        { id: 8, label: '100 ml - Bottle' },
    ],
    monthlySales: [
        { month: 'Jan', value: 120 }, { month: 'Feb', value: 135 }, { month: 'Mar', value: 160 },
        { month: 'Apr', value: 145 }, { month: 'May', value: 190 }, { month: 'Jun', value: 210 },
        { month: 'Jul', value: 180 }, { month: 'Aug', value: 240 }, { month: 'Sep', value: 280 },
        { month: 'Oct', value: 220 }, { month: 'Nov', value: 200 }, { month: 'Dec', value: 250 },
    ],
    topCategories: [
        { name: 'Fertilizer', count: 12, percentage: 45, color: 'bg-emerald-500' },
        { name: 'Pesticide', count: 8, percentage: 30, color: 'bg-rose-500' },
        { name: 'Growth Promoter', count: 5, percentage: 15, color: 'bg-amber-500' },
        { name: 'Seeds', count: 3, percentage: 10, color: 'bg-blue-500' },
    ]
};

export const MOCK_PRODUCTS = [
    {
        id: '1001',
        name: 'Samraddhi Gold',
        hindiName: 'समृद्धि गोल्ड',
        type: 'Product',
        category: 'Fertilizer',
        subCategory: ['Growth', 'Soil'],
        sku: 'SKU-SM-001',
        technical: 'Humic Acid 98%',
        hsnCode: '31010010',
        stock: 1540,
        status: 'Active',
        description: 'Premium quality humic acid for better root development and soil health.',
        crops: ['Wheat', 'Rice', 'Maize', 'Cotton'],
        insects: [],
        fungus: [],
        weeds: [],
        schemas: { active: true, type: 'Organic Certification' },
        socialLinks: [
            { platform: 'Facebook', url: 'https://facebook.com/samraddhigold' },
            { platform: 'Instagram', url: 'https://instagram.com/samraddhigold' }
        ],
        skus: [{ unit: '1 Kg', price: 450, mrp: 600 }, { unit: '500 gm', price: 240, mrp: 350 }],
        images: ['https://via.placeholder.com/400x300?text=Product+Image+1', 'https://via.placeholder.com/400x300?text=Product+Image+2'],
        pdfLabel: 'samraddhi-gold-label.pdf',
        image: null
    },
    {
        id: '1002',
        name: 'Raksha Kavach',
        hindiName: 'रक्षा कवच',
        type: 'Product',
        category: 'Pesticide',
        subCategory: ['Insecticide'],
        sku: 'SKU-RK-002',
        technical: 'Emamectin Benzoate 5% SG',
        hsnCode: '38089390',
        stock: 850,
        status: 'Active',
        description: 'Effective against bollworms and other caterpillars.',
        crops: ['Cotton', 'Chilli', 'Tomato'],
        insects: ['Bollworms', 'Caterpillars', 'Stem Borer'],
        fungus: [],
        weeds: [],
        schemas: { active: false },
        socialLinks: [
            { platform: 'Youtube', url: 'https://youtube.com/rakshakavach' }
        ],
        skus: [{ unit: '100 gm', price: 380, mrp: 550 }, { unit: '250 gm', price: 900, mrp: 1250 }],
        images: ['https://via.placeholder.com/400x300?text=Raksha+Kavach+1'],
        pdfLabel: 'raksha-kavach-label.pdf',
        image: null
    },
    {
        id: '1003',
        name: 'Urvarak Power',
        hindiName: 'उर्वरक पावर',
        type: 'Product',
        category: 'Fertilizer',
        subCategory: ['NPK'],
        sku: 'SKU-UP-003',
        technical: 'NPK 19:19:19',
        hsnCode: '31052000',
        stock: 45,
        status: 'Active',
        description: 'Water soluble fertilizer for all crops.',
        crops: ['Wheat', 'Rice', 'Maize', 'Soybean', 'Cotton', 'Mustard'],
        insects: [],
        fungus: [],
        weeds: [],
        schemas: { active: true, type: 'ISO 9001:2015' },
        socialLinks: [],
        skus: [{ unit: '1 Kg', price: 150, mrp: 200 }],
        images: [],
        pdfLabel: null,
        image: null
    },
    {
        id: '1004',
        name: 'Kitnashak X',
        hindiName: 'कीटनाशक X',
        type: 'Product',
        category: 'Pesticide',
        subCategory: ['Insecticide'],
        sku: 'SKU-KX-004',
        technical: 'Chlorpyrifos 20% EC',
        hsnCode: '38089320',
        stock: 120,
        status: 'Active',
        description: 'Broad spectrum insecticide for soil and foliage.',
        crops: ['Rice', 'Cotton', 'Wheat'],
        insects: ['Aphids', 'Worms', 'Beetles', 'Mites'],
        fungus: ['Blast', 'Blight'],
        weeds: ['Grass', 'Broadleaf'],
        schemas: { active: true, type: 'CIB Registration' },
        socialLinks: [
            { platform: 'Facebook', url: 'https://facebook.com/kitnashakx' },
            { platform: 'Website', url: 'https://kitnashakx.com' }
        ],
        skus: [{ unit: '1 Ltr', price: 550, mrp: 700 }, { unit: '500 ml', price: 300, mrp: 400 }],
        images: ['https://via.placeholder.com/400x300?text=Kitnashak+X+1', 'https://via.placeholder.com/400x300?text=Kitnashak+X+2', 'https://via.placeholder.com/400x300?text=Kitnashak+X+3'],
        pdfLabel: 'kitnashak-x-label.pdf',
        image: null
    }
];

export const MOCK_SOCIAL_PLATFORMS = [
    'Facebook', 'Instagram', 'Twitter', 'Youtube', 'LinkedIn', 'Website'
];
