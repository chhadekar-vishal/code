// Simple UserProfile module
(function(){
  const app = document.getElementById('app');

  function createProfile(user){
    const container = document.createElement('div');
    container.className = 'user-profile';

    const name = document.createElement('h2');
    name.textContent = user.name;

    const bio = document.createElement('p');
    bio.textContent = user.bio;

    container.appendChild(name);
    container.appendChild(bio);

    return container;
  }

  // Example usage
  const exampleUser = { name: 'Alex Doe', bio: 'Front-end developer who loves JS.' };
  app.appendChild(createProfile(exampleUser));
})();