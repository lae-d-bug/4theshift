---
title: "Contact"
description: "Story tips, feedback, or something else."
---

<form id="fts-contact">
  <label class="fts-label" for="fts-topic">What is it about?</label>
  <select id="fts-topic" class="fts-input">
    <option value="Story tip">Story tip</option>
    <option value="Feedback">Feedback</option>
    <option value="Something else">Something else</option>
  </select>

  <label class="fts-label" for="fts-reply">Your contact (email or handle)</label>
  <input id="fts-reply" class="fts-input" type="text" placeholder="email or @handle" />

  <label class="fts-label" for="fts-msg">Your message</label>
  <textarea id="fts-msg" class="fts-input" rows="7" placeholder="Write here"></textarea>

  <p id="fts-error" class="fts-error" hidden>Add your contact and your message first.</p>
  <button type="submit" class="btn btn-solid">Send message</button>
</form>

<script>
(function () {
  var form = document.getElementById('fts-contact');
  if (!form) { return; }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var topic = document.getElementById('fts-topic').value;
    var reply = document.getElementById('fts-reply').value.trim();
    var msg = document.getElementById('fts-msg').value.trim();
    var err = document.getElementById('fts-error');
    if (!reply || !msg) { err.hidden = false; return; }
    err.hidden = true;
    var body = 'Reply contact: ' + reply + '\n\n' + msg;
    var href = 'mailto:fortheshift@proton.me?subject=' + encodeURIComponent(topic) + '&body=' + encodeURIComponent(body);
    window.location.href = href;
  });
})();
</script>
