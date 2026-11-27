/* Keeping a copy: turns the whole book into a short piece of text that can be
   put on the end of a link, and back again. It squeezes the text first when
   the device knows how, and falls back to plain text when it does not. */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.GrandmaShare = api;
  }
})(typeof self !== 'undefined' ? self : this, function (root) {
  'use strict';

  var scope = typeof globalThis !== 'undefined' ? globalThis : root;

  function bytesToBase64Url(bytes) {
    var binary = '';
    for (var i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function base64UrlToBytes(text) {
    var padded = text.replace(/-/g, '+').replace(/_/g, '/');
    while (padded.length % 4 !== 0) padded += '=';
    var binary = atob(padded);
    var bytes = new Uint8Array(binary.length);
    for (var i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
  }

  var MAX_UNPACK_BYTES = 1024 * 1024;

  function collectStream(stream, maxBytes) {
    var reader = stream.getReader();
    var chunks = [];
    var total = 0;
    function finish() {
      var out = new Uint8Array(total);
      var at = 0;
      chunks.forEach(function (chunk) {
        out.set(chunk, at);
        at += chunk.length;
      });
      return out;
    }
    function tooBig() {
      var err = new Error('The opened copy is too big.');
      return reader.cancel().then(function () { throw err; }, function () { throw err; });
    }
    function pump() {
      return reader.read().then(function (part) {
        if (part.done) return finish();
        var chunk = part.value instanceof Uint8Array ? part.value : new Uint8Array(part.value);
        total += chunk.length;
        if (total > maxBytes) return tooBig();
        chunks.push(chunk);
        return pump();
      });
    }
    return pump();
  }

  function runStream(Stream, bytes, maxBytes) {
    var stream = new Blob([bytes]).stream().pipeThrough(new Stream('deflate-raw'));
    return collectStream(stream, maxBytes === undefined ? Infinity : maxBytes);
  }

  function canSqueeze() {
    return typeof scope.CompressionStream === 'function' && typeof scope.DecompressionStream === 'function' &&
      typeof Blob === 'function' && typeof Response === 'function';
  }

  /* Returns text like "z1.abc" (squeezed) or "p1.abc" (plain). */
  function pack(state, engine) {
    var plain = engine.packState(state);
    if (!canSqueeze()) return Promise.resolve(plain);
    var bytes = new TextEncoder().encode(JSON.stringify(state));
    return runStream(scope.CompressionStream, bytes).then(function (small) {
      var squeezed = 'z1.' + bytesToBase64Url(small);
      return squeezed.length < plain.length ? squeezed : plain;
    }).catch(function () {
      return plain;
    });
  }

  /* Gives back the saved state, or null when the text is not ours. */
  function unpack(text, engine) {
    var s = String(text).replace(/^#/, '');
    if (s.slice(0, 3) !== 'z1.') return Promise.resolve(engine.unpackState(s));
    if (!canSqueeze()) return Promise.resolve(null);
    return Promise.resolve().then(function () {
      return runStream(scope.DecompressionStream, base64UrlToBytes(s.slice(3)), MAX_UNPACK_BYTES);
    }).then(function (bytes) {
      var value = JSON.parse(new TextDecoder().decode(bytes));
      return value !== null && typeof value === 'object' ? value : null;
    }).catch(function () {
      return null;
    });
  }

  return { pack: pack, unpack: unpack, canSqueeze: canSqueeze };
});
