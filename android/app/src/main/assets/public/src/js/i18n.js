/* English copy catalog. Add future locales with the same keys; keep markup as a no-JS fallback. */
(function () {
    const catalogs = {
        en: {
            'brand.eyebrow': 'A little word adventure',
            'brand.name': 'Word Serpent',
            'welcome.kicker': 'Come as you are',
            'welcome.titleFirst': 'Words bring us',
            'welcome.titleLast': 'together.',
            'welcome.description': 'Meet a friendly serpent, follow the letters, and find little words that open big worlds. Take your time. Every turn is part of the adventure.',
            'welcome.start': 'Start a word journey',
            'welcome.note': 'No rush. No wrong way to learn.',
            'welcome.promisePace': 'Your own pace',
            'welcome.promiseControls': 'Touch or keyboard',
            'welcome.promiseSound': 'Sound is optional',
            'welcome.artCaption': 'One word at a time',
            'welcome.valuePaceTitle': 'Curiosity over speed',
            'welcome.valuePaceBody': 'Pause, explore, and find your rhythm.',
            'welcome.valueKindTitle': 'Kindness in every turn',
            'welcome.valueKindBody': 'Mistakes are simply new ways to learn.',
            'welcome.valueWorldTitle': 'A world of words',
            'welcome.valueWorldBody': 'Start in English. More languages can join the journey.',
            'stages.eyebrow': 'Pick up wherever you like',
            'stages.title': 'Choose a word journey',
            'stages.description': "Explore a stage you've unlocked. You can always come back and try again.",
            'footer.message': 'Made for curious minds, kind hearts, and every kind of learner.',
            'footer.belonging': 'You belong here.',
            'progress.summary': '{stages} word journeys · {stars} stars',
            'settings.soundOff': 'Sound off',
            'settings.soundOn': 'Sound on',
        },
    };

    function apply(locale = 'en') {
        const selected = catalogs[locale] || catalogs.en;
        document.documentElement.lang = locale in catalogs ? locale : 'en';
        document.querySelectorAll('[data-i18n]').forEach(node => {
            const value = selected[node.dataset.i18n];
            if (value !== undefined) node.textContent = value;
        });
    }

    function text(key, values = {}, locale = 'en') {
        let value = (catalogs[locale] || catalogs.en)[key] || catalogs.en[key] || key;
        Object.entries(values).forEach(([name, replacement]) => {
            value = value.replaceAll(`{${name}}`, String(replacement));
        });
        return value;
    }

    window.WordSerpentI18n = Object.freeze({ apply, catalogs, text });
    apply(document.documentElement.lang || 'en');
})();
