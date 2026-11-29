// navigationMap.js - Clean URLs version

// Navigation map - update this when project order changes
var projectNavigation = {
    // projectId: { prev: 'previous-project', next: 'next-project' }
    0: { prev: 'marmeladych', next: 'hoitola-helsinki' },
    1: { prev: 'simely-oy', next: 'jh-ompelimo' },
    2: { prev: 'hoitola-helsinki', next: 'pxp' },
    3: { prev: 'jh-ompelimo', next: 'malinovka' },
    4: { prev: 'pxp', next: 'decibel' },
    5: { prev: 'malinovka', next: 'marmeladych' },
    6: { prev: 'decibel', next: 'simely-oy' }
};

// Project IDs for each file (without .html)
var projectIds = {
    'simely-oy': 0,
    'hoitola-helsinki': 1,
    'jh-ompelimo': 2,
    'pxp': 3,
    'malinovka': 4,
    'decibel': 5,
    'marmeladych': 6
};

// Total number of projects
var totalProjects = 7;
