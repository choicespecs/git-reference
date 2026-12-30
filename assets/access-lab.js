(() => {
  const lab = document.querySelector('.access-lab');
  const boxes = [...lab.querySelectorAll('input')];
  const update = () => {
    const { selected, granted, requested, preview, existing } =
      Object.fromEntries(boxes.map(box => [box.id, box.checked]));
    let access = 'The requested token permits topic updates.';
    if (!selected) access = 'The installation cannot issue a token for this project.';
    else if (requested && !granted) access = 'The requested write permission exceeds the installation grant.';
    else if (!requested) access = 'A read-only token cannot replace topics.';
    let action = 'The workflow can submit the proposed topic list.';
    if (existing) action = 'The workflow preserves the existing topics.';
    else if (preview) action = 'Dry run prevents the workflow from writing.';
    else if (!selected || !granted || !requested) action = 'The update is blocked by GitHub.';
    lab.querySelector('output').textContent = access + ' ' + action;
  };
  lab.addEventListener('change', update);
  lab.querySelector('button').addEventListener('click', () => {
    boxes.forEach(box => { box.checked = box.defaultChecked; });
    update();
  });
  update();
})();
