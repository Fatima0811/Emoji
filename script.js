const emojiBody = document.getElementById('emojiBody');
const searchInput = document.getElementById('searchInput');

// Initial Display on window load
window.onload = () => {
    // emojiList variable comes from the external script link
    displayEmojis(emojiList);
};

function displayEmojis(data) {
    emojiBody.innerHTML = ""; 

    data.forEach(emoji => {
        const row = document.createElement('tr');

        // Aliases ko format karna: 
        // 1. Tags array se pehla tag lo ya description ka ek hissa
        // 2. Agar tags empty hain toh description ko hi alias bana do
        let alias = emoji.aliases && emoji.aliases.length > 0 
                    ? emoji.aliases.join(", ") 
                    : emoji.description.split(" ").slice(0, 2).join(" ");

        row.innerHTML = `
            <td class="emoji-char">${emoji.emoji}</td>
            <td class="emoji-aliases">${alias}</td>
            <td class="emoji-desc">${emoji.description}</td>
        `;
        emojiBody.appendChild(row);
    });
}

// Dynamic Search Functionality
searchInput.addEventListener('keyup', (e) => {
    const value = e.target.value.toLowerCase();
    
    const filteredData = emojiList.filter(emoji => {
        return (
            emoji.description.toLowerCase().includes(value) ||
            emoji.aliases.some(alias => alias.toLowerCase().includes(value)) ||
            emoji.tags.some(tag => tag.toLowerCase().includes(value))
        );
    });

    displayEmojis(filteredData);
});