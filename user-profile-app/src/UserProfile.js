// Simple UserProfile module with separated rendering logic
(function(){
  const app = document.getElementById('app');

  /**
   * createProfile - returns a DOM element for a user profile
   * @param {{name:string,bio:string}} user
   * @returns {HTMLElement}
   */
  function createProfile(user){
    const container = document.createElement('div');
    container.className = 'user-profile';

    const name = document.createElement('h2');
    name.textContent = user && user.name ? user.name : 'Anonymous';

    const bio = document.createElement('p');
    bio.textContent = user && user.bio ? user.bio : '';

    container.appendChild(name);
    container.appendChild(bio);

    return container;
  }

  // Expose a tiny API for other scripts (attach to window for this simple demo)
  window.UserProfile = {
    createProfile,
    // helper to render into the #app container
    renderToApp(user){
      const el = createProfile(user);
      // clear previous
      app.innerHTML = '';
      app.appendChild(el);
      return el;
    }
  };

  // Example usage
  const exampleUser = { name: 'Alex Doe', bio: 'Front-end developer who loves JS.' };
  window.UserProfile.renderToApp(exampleUser);
})();