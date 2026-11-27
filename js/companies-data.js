/**
 * Load company brand themes from one JSON source.
 * Add a company to js/companies-data.json; no new theme code is required.
 */
(function (global) {
  "use strict";

  var ready = fetch((global.__COMPANY_DATA_BASE || "") + "js/companies-data.json")
    .then(function (response) {
      if (!response.ok) throw new Error("company themes " + response.status);
      return response.json();
    })
    .then(function (list) {
      if (!Array.isArray(list)) throw new Error("company themes must be an array");
      var companies = {};
      list.forEach(function (company) {
        if (!company || !company.slug) return;
        companies[company.slug] = company;
      });
      global.COMPANIES = companies;
      global.COMPANY_LIST = list.filter(function (company) {
        return company && company.slug;
      });
      return global.COMPANY_LIST;
    });

  global.CompanyThemes = { ready: ready };
})(window);
