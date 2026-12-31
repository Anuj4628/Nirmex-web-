/**
 * NIRMEX METAL INDUSTRIES — SITEMAP GENERATOR
 * Generates standards-compliant XML sitemap covering all valid canonical SEO URLs:
 * - Core company pages (/, /about, /contact)
 * - Material landing pages (/stainless-steel, /copper, /duplex-super-duplex, etc.)
 * - Product category landing pages (/products/flanges-manufactured-in-mumbai, etc.)
 * - Product + Material pages (/products/flanges-stainless-steel-manufactured-in-mumbai, etc.)
 * - Product + Material + Grade pages (/products/flanges-stainless-steel-304-manufactured-in-mumbai, etc.)
 * - Product + Material + Type pages (/products/flanges-stainless-steel-304-weld-neck-flanges-manufactured-in-mumbai, etc.)
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SITE_DOMAIN = 'https://nirmexmetal.com';
const TODAY = new Date().toISOString().split('T')[0];

// Master Materials
const MATERIALS = [
  { slug: 'stainless-steel', grades: ['304', '304l', '316', '316l', '321', '347', '310s', '904l'] },
  { slug: 'carbon-steel', grades: ['a105', 'a350-lf2', 'a694-f52', 'a694-f60', 'a694-f65'] },
  { slug: 'copper', grades: ['c70600', 'c71500', 'naval-brass', 'c11000'] },
  { slug: 'duplex-super-duplex', grades: ['f51', 'f60', 'f53', 'f55'] },
  { slug: 'alloy-steel', grades: ['f5', 'f9', 'f11', 'f22', 'f91'] },
  { slug: 'nickel-alloy', grades: ['nickel-200', 'nickel-201', 'incoloy-800', 'incoloy-825', 'alloy-20'] },
  { slug: 'inconel', grades: ['inconel-600', 'inconel-601', 'inconel-625', 'inconel-718'] },
  { slug: 'monel', grades: ['monel-400', 'monel-k500'] },
  { slug: 'hastelloy', grades: ['hastelloy-c276', 'hastelloy-c22', 'hastelloy-b2'] },
  { slug: 'titanium', grades: ['grade-1', 'grade-2', 'grade-5', 'grade-7'] },
  { slug: 'high-alloy', grades: ['alloy-20', 'alloy-28', '904l', 'smo-254', 'al-6xn'] },
  { slug: 'aluminium', grades: ['6061-t6', '6082-t6', '5083-h111', '7075-t6'] },
];

// Manufacturing Division Product × Material × Grade Verification Map
const MFG_PRODUCT_GRADE_MAP = {
  'forged-fittings': {
    'stainless-steel': ['304', '304l', '316', '316l', '321', '347', '310s', '904l'],
    'carbon-steel': ['a105', 'a350-lf2', 'a694-f52', 'a694-f60', 'a694-f65'],
    'alloy-steel': ['f5', 'f9', 'f11', 'f22', 'f91'],
    'duplex-super-duplex': ['f51', 'f60', 'f53', 'f55'],
    'nickel-alloy': ['nickel-200', 'nickel-201', 'incoloy-800', 'incoloy-825', 'alloy-20', 'inconel-625', 'monel-400', 'hastelloy-c276'],
    'monel': ['monel-400', 'monel-k500'],
    'inconel': ['inconel-600', 'inconel-601', 'inconel-625', 'inconel-718'],
    'hastelloy': ['hastelloy-c276', 'hastelloy-c22', 'hastelloy-b2'],
    'titanium': ['grade-1', 'grade-2', 'grade-5', 'grade-7'],
    'copper': ['c70600', 'c71500', 'c11000', 'naval-brass'],
    'high-alloy': ['alloy-20', '904l', 'smo-254', 'al-6xn', 'alloy-28'],
    'aluminium': ['6061-t6', '6082-t6', '7075-t6', '2014'],
  },
  'flanges': {
    'stainless-steel': ['304', '304l', '316', '316l', '321', '347', '310s', '904l'],
    'carbon-steel': ['a105', 'a350-lf2', 'a694-f52', 'a694-f60', 'a694-f65'],
    'alloy-steel': ['f5', 'f9', 'f11', 'f22', 'f91'],
    'duplex-super-duplex': ['f51', 'f60', 'f53', 'f55'],
    'nickel-alloy': ['nickel-200', 'nickel-201', 'incoloy-800', 'incoloy-825', 'alloy-20'],
    'monel': ['monel-400', 'monel-k500'],
    'inconel': ['inconel-600', 'inconel-601', 'inconel-625', 'inconel-718'],
    'hastelloy': ['hastelloy-c276', 'hastelloy-c22', 'hastelloy-b2'],
    'titanium': ['grade-1', 'grade-2', 'grade-5', 'grade-7'],
    'copper': ['c70600', 'c71500', 'c11000', 'naval-brass'],
    'high-alloy': ['alloy-20', '904l', 'smo-254', 'al-6xn', 'alloy-28'],
    'aluminium': ['6061-t6', '6082-t6', '5083-h111', '7075-t6'],
  },
  'fasteners': {
    'stainless-steel': ['a193-b8', 'a193-b8m', '304', '304l', '316', '316l', '321', '347', '310s', '410', '904l'],
    'carbon-steel': ['a193-b7', 'a194-2h', 'a325'],
    'alloy-steel': ['a193-b7', 'a193-b7m', 'a193-b16', 'a194-7', 'aisi-4140', 'aisi-4340'],
    'duplex-super-duplex': ['s31803', 's32205', 's32750', 's32760'],
    'nickel-alloy': ['nickel-200', 'incoloy-800', 'incoloy-825', 'alloy-20', 'inconel-625', 'inconel-718', 'monel-400', 'hastelloy-c276'],
    'monel': ['monel-400', 'monel-k500'],
    'inconel': ['inconel-600', 'inconel-625', 'inconel-718'],
    'hastelloy': ['hastelloy-c276', 'hastelloy-c22', 'hastelloy-b2'],
    'titanium': ['grade-2', 'grade-5', 'grade-7'],
    'copper': ['c70600', 'c71500', 'naval-brass', 'c11000'],
    'high-alloy': ['alloy-20', '904l', 'smo-254', 'al-6xn'],
    'aluminium': ['6061-t6', '7075-t6', '2014'],
  },
  'butt-weld-fittings': {
    'stainless-steel': ['304', '304l', '316', '316l', '321', '347', '310s', '904l'],
    'carbon-steel': ['a234-wpb', 'a420-wpl6'],
    'alloy-steel': ['wp5', 'wp9', 'wp11', 'wp22', 'wp91'],
    'duplex-super-duplex': ['s31803', 's32205', 's32750', 's32760'],
    'nickel-alloy': ['nickel-200', 'nickel-201', 'incoloy-800', 'incoloy-825', 'alloy-20', 'inconel-625', 'monel-400', 'hastelloy-c276'],
    'monel': ['monel-400', 'monel-k500'],
    'inconel': ['inconel-600', 'inconel-601', 'inconel-625'],
    'hastelloy': ['hastelloy-c276', 'hastelloy-c22', 'hastelloy-b2'],
    'titanium': ['grade-1', 'grade-2', 'grade-5', 'grade-7'],
    'copper': ['c70600', 'c71500', 'c11000'],
    'high-alloy': ['alloy-20', '904l', 'smo-254', 'al-6xn', 'alloy-28'],
    'aluminium': ['6061-t6', '5083-h111', '6082-t6'],
  },
  'pipes-tubes': {
    'stainless-steel': ['304', '304l', '316', '316l', '321', '347', '310s', '904l'],
    'carbon-steel': ['a106-gr-b', 'a53-gr-b', 'api-5l-gr-b', 'a333-gr-6'],
    'alloy-steel': ['p5', 'p9', 'p11', 'p22', 'p91'],
    'duplex-super-duplex': ['s31803', 's32205', 's32750', 's32760'],
    'nickel-alloy': ['nickel-200', 'nickel-201', 'incoloy-800', 'incoloy-825', 'alloy-20', 'inconel-625', 'monel-400', 'hastelloy-c276'],
    'monel': ['monel-400', 'monel-k500'],
    'inconel': ['inconel-600', 'inconel-601', 'inconel-625', 'inconel-718'],
    'hastelloy': ['hastelloy-c276', 'hastelloy-c22', 'hastelloy-b2'],
    'titanium': ['grade-1', 'grade-2', 'grade-5', 'grade-7'],
    'copper': ['c70600', 'c71500', 'c12200', 'c11000'],
    'high-alloy': ['alloy-20', '904l', 'smo-254', 'al-6xn', 'alloy-28'],
    'aluminium': ['6061-t6', '6082-t6', '5083-h111', '5086'],
  },
  'sheets-plates': {
    'stainless-steel': ['304', '304l', '316', '316l', '321', '347', '310s', '904l', '410'],
    'carbon-steel': ['a516-gr-60', 'a516-gr-70'],
    'alloy-steel': ['a387-gr-11', 'a387-gr-22'],
    'duplex-super-duplex': ['s31803', 's32205', 's32750', 's32760'],
    'nickel-alloy': ['nickel-200', 'nickel-201', 'incoloy-800', 'incoloy-825', 'alloy-20', 'inconel-625', 'monel-400', 'hastelloy-c276'],
    'monel': ['monel-400', 'monel-k500'],
    'inconel': ['inconel-600', 'inconel-601', 'inconel-625', 'inconel-718'],
    'hastelloy': ['hastelloy-c276', 'hastelloy-c22', 'hastelloy-b2'],
    'titanium': ['grade-1', 'grade-2', 'grade-5', 'grade-7'],
    'copper': ['c70600', 'c71500', 'c11000', 'naval-brass'],
    'high-alloy': ['alloy-20', '904l', 'smo-254', 'al-6xn', 'alloy-28'],
    'aluminium': ['6061-t6', '6082-t6', '5083-h111', '5086', '7075-t6', '2014'],
  },
  'rods-bars': {
    'stainless-steel': ['304', '304l', '316', '316l', '321', '347', '310s', '410', '904l'],
    'carbon-steel': ['aisi-1018', 'aisi-1045', 'a105', 'a350-lf2'],
    'alloy-steel': ['aisi-4140', 'aisi-4340', 'f11', 'f22', 'f91'],
    'duplex-super-duplex': ['s31803', 's32205', 's32750', 's32760'],
    'nickel-alloy': ['nickel-200', 'nickel-201', 'incoloy-800', 'incoloy-825', 'alloy-20', 'inconel-625', 'inconel-718', 'monel-400', 'hastelloy-c276'],
    'monel': ['monel-400', 'monel-k500'],
    'inconel': ['inconel-600', 'inconel-601', 'inconel-625', 'inconel-718'],
    'hastelloy': ['hastelloy-c276', 'hastelloy-c22', 'hastelloy-b2'],
    'titanium': ['grade-1', 'grade-2', 'grade-5', 'grade-7'],
    'copper': ['c70600', 'c71500', 'naval-brass', 'c11000'],
    'high-alloy': ['alloy-20', '904l', 'smo-254', 'al-6xn', 'alloy-28'],
    'aluminium': ['6061-t6', '6082-t6', '7075-t6', '2014'],
  },
  'ferrule-fittings': {
    'stainless-steel': ['316', '316l', '304', '304l', '321', '904l'],
    'carbon-steel': ['aisi-1045', 'aisi-1018', 'a105'],
    'alloy-steel': ['f11', 'f22', 'aisi-4140'],
    'duplex-super-duplex': ['s31803', 's32205', 's32750', 's32760'],
    'nickel-alloy': ['nickel-200', 'incoloy-825', 'alloy-20', 'inconel-625', 'monel-400', 'hastelloy-c276'],
    'monel': ['monel-400', 'monel-k500'],
    'inconel': ['inconel-600', 'inconel-625'],
    'hastelloy': ['hastelloy-c276', 'hastelloy-c22'],
    'titanium': ['grade-2', 'grade-5'],
    'copper': ['naval-brass', 'c70600', 'c71500'],
  },
  'dairy-pharma-fittings': {
    'stainless-steel': ['316l', '316', '304l', '304'],
    'carbon-steel': ['a105', 'a234-wpb'],
    'alloy-steel': ['f11', 'f22'],
    'duplex-super-duplex': ['s31803', 's32205', 's32750'],
    'nickel-alloy': ['incoloy-825', 'alloy-20', 'hastelloy-c276', 'inconel-625'],
    'inconel': ['inconel-625'],
    'hastelloy': ['hastelloy-c22', 'hastelloy-c276'],
    'titanium': ['grade-2'],
  },
};

// Supplier Division Product × Material × Grade Verification Map
const SUPPLIER_PRODUCT_GRADE_MAP = {
  'hose-pipes': {
    'stainless-steel': ['321', '316l', '316', '304l', '304'],
    'carbon-steel': ['astm-a1008', 'a106-gr-b', 'a53-gr-b'],
    'alloy-steel': ['f11', 'f22'],
    'duplex-super-duplex': ['s31803', 's32205', 's32750', 's32760'],
    'nickel-alloy': ['inconel-625', 'hastelloy-c276', 'incoloy-825', 'monel-400'],
    'inconel': ['inconel-625', 'inconel-600'],
    'monel': ['monel-400'],
    'hastelloy': ['hastelloy-c276', 'hastelloy-c22'],
    'titanium': ['grade-2'],
    'high-alloy': ['alloy-20', '904l'],
  },
  'perforated-sheets': {
    'stainless-steel': ['304', '304l', '316', '316l', '310s', '430'],
    'carbon-steel': ['is-2062', 'astm-a1008'],
    'alloy-steel': ['a387-gr-11', 'a387-gr-22'],
    'duplex-super-duplex': ['s31803', 's32205', 's32750', 's32760'],
    'nickel-alloy': ['inconel-600', 'inconel-625', 'monel-400', 'incoloy-825'],
    'inconel': ['inconel-600', 'inconel-625'],
    'monel': ['monel-400'],
    'hastelloy': ['hastelloy-c276', 'hastelloy-c22'],
    'titanium': ['grade-1', 'grade-2'],
    'high-alloy': ['alloy-20', '904l', 'smo-254'],
    'aluminium': ['5083-h111', '6061-t6'],
  },
  'wire-mesh': {
    'stainless-steel': ['304', '304l', '316', '316l', '314', '310s'],
    'carbon-steel': ['astm-a228', 'aisi-1045'],
    'alloy-steel': ['50crv4', 'aisi-4140'],
    'duplex-super-duplex': ['s31803', 's32205', 's32750', 's32760'],
    'nickel-alloy': ['monel-400', 'inconel-600', 'inconel-625', 'nickel-200'],
    'inconel': ['inconel-600', 'inconel-601', 'inconel-625'],
    'monel': ['monel-400'],
    'hastelloy': ['hastelloy-c276', 'hastelloy-c22'],
    'titanium': ['grade-1', 'grade-2'],
    'high-alloy': ['904l', 'smo-254'],
  },
  'circle': {
    'stainless-steel': ['304', '304l', '316', '316l', '310s', '321', '430'],
    'carbon-steel': ['a516-gr-70', 'a516-gr-60', 'is-2062'],
    'alloy-steel': ['a387-gr-11', 'a387-gr-22'],
    'duplex-super-duplex': ['s31803', 's32205', 's32750', 's32760'],
    'nickel-alloy': ['inconel-600', 'inconel-625', 'monel-400', 'incoloy-825', 'nickel-200'],
    'inconel': ['inconel-600', 'inconel-625'],
    'monel': ['monel-400'],
    'hastelloy': ['hastelloy-c276', 'hastelloy-c22'],
    'titanium': ['grade-1', 'grade-2', 'grade-5'],
    'high-alloy': ['alloy-20', '904l', 'smo-254'],
    'aluminium': ['5083-h111', '6061-t6', '5086'],
  },
  'flat-bars': {
    'stainless-steel': ['304', '304l', '316', '316l', '310s', '321', '410'],
    'carbon-steel': ['is-2062', 'aisi-1018', 'aisi-1045'],
    'alloy-steel': ['aisi-4140', 'aisi-4340'],
    'duplex-super-duplex': ['s31803', 's32205', 's32750', 's32760'],
    'nickel-alloy': ['inconel-625', 'monel-400', 'hastelloy-c276', 'incoloy-825', 'nickel-200'],
    'inconel': ['inconel-600', 'inconel-625', 'inconel-718'],
    'monel': ['monel-400', 'monel-k500'],
    'hastelloy': ['hastelloy-c276', 'hastelloy-c22'],
    'titanium': ['grade-2', 'grade-5'],
    'copper': ['c11000', 'c10200', 'c70600', 'naval-brass'],
    'high-alloy': ['alloy-20', '904l', 'smo-254'],
    'aluminium': ['6061-t6', '6082-t6', '7075-t6'],
  },
  'patapatti-strips': {
    'stainless-steel': ['304', '304l', '316', '316l', '301', '430'],
    'carbon-steel': ['astm-a1008', 'sae-1075', 'is-2062'],
    'alloy-steel': ['50crv4', 'aisi-4140'],
    'duplex-super-duplex': ['s31803', 's32205', 's32750'],
    'nickel-alloy': ['inconel-600', 'inconel-625', 'monel-400', 'nickel-201'],
    'inconel': ['inconel-600', 'inconel-601', 'inconel-625'],
    'monel': ['monel-400'],
    'hastelloy': ['hastelloy-c276'],
    'titanium': ['grade-1', 'grade-2'],
    'high-alloy': ['904l', 'smo-254'],
    'aluminium': ['5083-h111', '6061-t6'],
  },
  'ring': {
    'stainless-steel': ['304', '304l', '316', '316l', '321', '347', '310s'],
    'carbon-steel': ['a105', 'a350-lf2', 'aisi-1045'],
    'alloy-steel': ['aisi-4140', 'aisi-4340', 'aisi-8620', 'f11', 'f22'],
    'duplex-super-duplex': ['s31803', 's32205', 's32750', 's32760'],
    'nickel-alloy': ['inconel-625', 'inconel-718', 'monel-400', 'hastelloy-c276'],
    'inconel': ['inconel-600', 'inconel-625', 'inconel-718'],
    'monel': ['monel-400', 'monel-k500'],
    'hastelloy': ['hastelloy-c276', 'hastelloy-c22'],
    'titanium': ['grade-2', 'grade-5'],
    'high-alloy': ['alloy-20', '904l', 'smo-254'],
  },
  'coil': {
    'stainless-steel': ['304', '304l', '316', '316l', '310s', '321', '430'],
    'carbon-steel': ['is-2062', 'astm-a1008'],
    'alloy-steel': ['a387-gr-11', 'a387-gr-22'],
    'duplex-super-duplex': ['s31803', 's32205', 's32750'],
    'nickel-alloy': ['inconel-600', 'inconel-625', 'monel-400', 'incoloy-825'],
    'inconel': ['inconel-600', 'inconel-625'],
    'monel': ['monel-400'],
    'hastelloy': ['hastelloy-c276', 'hastelloy-c22'],
    'titanium': ['grade-1', 'grade-2'],
    'high-alloy': ['alloy-20', '904l', 'smo-254'],
    'aluminium': ['5083-h111', '6061-t6', '5086'],
  },
  'wires': {
    'stainless-steel': ['304', '304l', '316', '316l', 'er308l', 'er316l', '310s', '321'],
    'carbon-steel': ['astm-a228', 'aisi-1018', 'aisi-1045'],
    'alloy-steel': ['er80s-b2', 'er90s-b3', '50crv4'],
    'duplex-super-duplex': ['er2209', 's31803', 's32205', 'er2594', 's32750'],
    'nickel-alloy': ['ernicrmo-3', 'ernicu-7', 'inconel-625', 'inconel-718', 'monel-400', 'hastelloy-c276'],
    'inconel': ['ernicrmo-3', 'inconel-600', 'inconel-625', 'inconel-718'],
    'monel': ['ernicu-7', 'monel-400', 'monel-k500'],
    'hastelloy': ['hastelloy-c276', 'hastelloy-c22'],
    'titanium': ['erti-2', 'erti-5', 'grade-2', 'grade-5'],
    'high-alloy': ['alloy-20', '904l'],
    'aluminium': ['6061-t6'],
  },
};

// Product Families
const PRODUCTS = [
  {
    slug: 'flanges',
    hasTypes: true,
    types: [
      'weld-neck-flanges',
      'slip-on-flanges',
      'blind-flanges',
      'socket-weld-flanges',
      'threaded-flanges',
      'lap-joint-flanges',
      'orifice-flanges',
      'spectacle-blind-flanges',
      'long-weld-neck-flanges',
    ],
  },
  {
    slug: 'forged-fittings',
    hasTypes: true,
    types: ['elbow-90', 'elbow-45', 'tee', 'union', 'coupling', 'cap', 'cross', 'bushing', 'nipple'],
  },
  {
    slug: 'butt-weld-fittings',
    hasTypes: true,
    types: [
      'elbow-90-lr',
      'elbow-45-lr',
      'tee-equal',
      'tee-reducing',
      'reducer-concentric',
      'reducer-eccentric',
      'cap',
      'stub-end',
    ],
  },
  {
    slug: 'fasteners',
    hasTypes: true,
    types: ['bolts', 'nuts', 'washers', 'anchors', 'retaining-rings', 'custom-fasteners'],
  },
  { slug: 'pipes-tubes', hasTypes: false },
  { slug: 'sheets-plates', hasTypes: false },
  { slug: 'rods-bars', hasTypes: false },
  { slug: 'dairy-pharma-fittings', hasTypes: false },
  { slug: 'flat-bars', hasTypes: false },
  { slug: 'circle', hasTypes: false },
  { slug: 'ferrule-fittings', hasTypes: false },
  { slug: 'hose-pipes', hasTypes: false },
  { slug: 'perforated-sheets', hasTypes: false },
  { slug: 'wire-mesh', hasTypes: false },
  { slug: 'patapatti-strips', hasTypes: false },
  { slug: 'ring', hasTypes: false },
  { slug: 'coil', hasTypes: false },
  { slug: 'wires', hasTypes: false },
];

const urls = [];

// 1. Static Pages
urls.push({ loc: `${SITE_DOMAIN}/`, priority: '1.0', changefreq: 'daily' });
urls.push({ loc: `${SITE_DOMAIN}/about`, priority: '0.8', changefreq: 'monthly' });
urls.push({ loc: `${SITE_DOMAIN}/contact-us.html`, priority: '0.9', changefreq: 'monthly' });

// 2. Material Landing Pages
for (const mat of MATERIALS) {
  urls.push({
    loc: `${SITE_DOMAIN}/${mat.slug}`,
    priority: '0.9',
    changefreq: 'weekly',
  });
}

// 3. Product Hierarchy
for (const prod of PRODUCTS) {
  // Product Category Level
  urls.push({
    loc: `${SITE_DOMAIN}/products/${prod.slug}-manufactured-in-mumbai`,
    priority: '0.9',
    changefreq: 'weekly',
  });

  // Product + Material Level
  for (const mat of MATERIALS) {
    const prodGradeMap = MFG_PRODUCT_GRADE_MAP[prod.slug] || SUPPLIER_PRODUCT_GRADE_MAP[prod.slug];
    if (prodGradeMap && !prodGradeMap[mat.slug]) continue;

    urls.push({
      loc: `${SITE_DOMAIN}/products/${prod.slug}-${mat.slug}-manufactured-in-mumbai`,
      priority: '0.85',
      changefreq: 'weekly',
    });

    const gradesForProdMat = prodGradeMap ? prodGradeMap[mat.slug] : mat.grades;

    // Product + Material + Grade Level
    for (const grade of gradesForProdMat) {
      urls.push({
        loc: `${SITE_DOMAIN}/products/${prod.slug}-${mat.slug}-${grade}-manufactured-in-mumbai`,
        priority: '0.8',
        changefreq: 'weekly',
      });
    }

    // Product + Material + Type Level (if product has types)
    if (prod.hasTypes && prod.types && gradesForProdMat.length > 0) {
      for (const type of prod.types) {
        // e.g. /products/flanges-stainless-steel-304-weld-neck-flanges-manufactured-in-mumbai
        const primaryGrade = gradesForProdMat[0];
        urls.push({
          loc: `${SITE_DOMAIN}/products/${prod.slug}-${mat.slug}-${primaryGrade}-${type}-manufactured-in-mumbai`,
          priority: '0.8',
          changefreq: 'weekly',
        });
      }
    }
  }
}

// Generate XML
const xmlLines = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
];

for (const entry of urls) {
  xmlLines.push('  <url>');
  xmlLines.push(`    <loc>${entry.loc}</loc>`);
  xmlLines.push(`    <lastmod>${TODAY}</lastmod>`);
  xmlLines.push(`    <changefreq>${entry.changefreq}</changefreq>`);
  xmlLines.push(`    <priority>${entry.priority}</priority>`);
  xmlLines.push('  </url>');
}

xmlLines.push('</urlset>');

const publicDir = path.resolve(__dirname, '../public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

const sitemapPath = path.join(publicDir, 'sitemap.xml');
fs.writeFileSync(sitemapPath, xmlLines.join('\n'), 'utf-8');

console.log(`✓ Successfully generated sitemap.xml with ${urls.length} verified canonical URLs at: ${sitemapPath}`);

