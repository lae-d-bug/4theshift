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

  <p id="fts-error" class="fts-error" hidden></p>
  <p id="fts-done" class="fts-done" hidden>Message sent. Talk soon.</p>
  <button type="submit" class="btn btn-solid" id="fts-send">Send message</button>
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
    var done = document.getElementById('fts-done');
    var btn = document.getElementById('fts-send');
    function showErr(text) { done.hidden = true; err.textContent = text; err.hidden = false; }
    if (!reply || !msg) { showErr('Add your contact and your message first.'); return; }
    err.hidden = true;
    btn.disabled = true;
    btn.textContent = 'Sending...';
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        access_key: 'a15cf033-6ff6-4c01-a758-5a51d6659fc8',
        from_name: '4TheShift website',
        subject: topic,
        'Reply contact': reply,
        'Message': msg
      })
    }).then(function (res) { return res.json(); }).then(function (data) {
      if (data && (data.success === 'true' || data.success === true)) {
        form.reset();
        err.hidden = true;
        done.hidden = false;
        btn.disabled = false;
        btn.textContent = 'Send message';
      } else {
        showErr('Something went wrong. Email us instead: fortheshift@proton.me');
        btn.disabled = false;
        btn.textContent = 'Send message';
      }
    }).catch(function () {
      showErr('Something went wrong. Email us instead: fortheshift@proton.me');
      btn.disabled = false;
      btn.textContent = 'Send message';
    });
  });
})();
</script>
