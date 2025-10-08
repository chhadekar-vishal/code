// Tiny smoke test (not using a test runner) to validate createProfile returns an element
(function(){
  if (!window.UserProfile) return;
  const el = window.UserProfile.createProfile({ name: 'Test', bio: 'Bio' });
  if (!(el instanceof HTMLElement)) {
    console.error('UserProfile.createProfile did not return an HTMLElement');
  } else {
    console.log('UserProfile.createProfile smoke test passed');
  }
})();