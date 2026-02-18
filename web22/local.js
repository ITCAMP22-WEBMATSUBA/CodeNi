localStorage.setItem('hippo', 'Moodeng');
localStorage.setItem('hippo', JSON.stringify({ name: 'Moodeng' }));
localStorage.setItem('hippo', JSON.stringify([1, 2, 3]));
localStorage.getItem('hippo');
localStorage.removeItem('hippo');