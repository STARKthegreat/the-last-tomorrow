window.qa = {
  draw() {
    renderer.render(scene, camera);
  },
  get state() {
    return [
      player.x,
      player.y,
      player.z,
      low,
      world.partsFound,
      relayUnlocked,
      ended,
      suitIntegrity,
      eliAvatar.visible,
    ];
  },
  step(n = 1) {
    while (n--) {
      updateMovement(1 / 60);
      updatePatrols(1 / 60, (clock.elapsedTime += 1 / 60));
    }
    updateTargets(clock.elapsedTime);
    return this.state;
  },
  go(x, z, a = 0, p = 0) {
    yaw = a;
    pitch = p;
    velocityY = 0;
    characterBody.setTranslation({ x, y: low ? 0.61 : 0.88, z }, true);
    physicsWorld.step();
    return this.step(4);
  },
  use(id) {
    const o = interactables.find((v) => v.id === id);
    this.go(o.pos.x, o.pos.z + 1.3);
    if (nearestTarget()?.id !== id) throw Error('missed ' + id);
    interact();
    while (dialogueOpen && !ended) nextDialogue();
    return this.step(54);
  },
};
