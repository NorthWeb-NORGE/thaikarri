// Stengt-melding for Thaikarri.
// - Alt med attributtet data-stengt (banner og merknad) skjules automatisk fra stengtTil.
// - window.erStengt() brukes av menysiden for å skjule "Ring oss nå" mens vi har stengt.
// Endre datoene her hvis åpningsdatoen endres.
(function () {
  var stengtFra = new Date("2026-12-19T00:00:00");
  var stengtTil = new Date("2027-02-01T00:00:00");

  window.erStengt = function () {
    var na = new Date();
    return na >= stengtFra && na < stengtTil;
  };

  if (new Date() >= stengtTil) {
    document.querySelectorAll("[data-stengt]").forEach(function (el) {
      el.hidden = true;
    });
  }
})();
