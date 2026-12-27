(function () {
  var projectLimit = 5;
  var publicationLimit = 10;

  function makeLink(record, title, recordBase) {
    var link = document.createElement("a");
    link.href = new URL(record.url || "", recordBase).href;
    link.textContent = title;
    return link;
  }

  function excerpt(text, limit) {
    var clean = (text || "").replace(/\s+/g, " ").trim();
    return clean.length > limit ? clean.slice(0, limit).replace(/\s+\S*$/, "") + "…" : clean;
  }

  function renderProjects(container, records, recordBase) {
    var section = container.children[0];
    var status = section.querySelector(".research-feed-status");
    var projects = records.filter(function (record) {
      return record && record.metadata && !record.metadata.draft;
    }).sort(function (a, b) {
      return String(b.metadata.start_date || "").localeCompare(String(a.metadata.start_date || ""));
    }).slice(0, projectLimit);

    if (!projects.length) {
      status.textContent = "No projects are currently listed.";
      return;
    }
    status.remove();

    projects.forEach(function (project) {
      var item = document.createElement("article");
      item.className = "research-record";
      var heading = document.createElement("h3");
      heading.appendChild(makeLink(project, project.title || project.metadata.title || "Project", recordBase));
      item.appendChild(heading);

      var dates = [project.metadata.start_date, project.metadata.end_date].filter(Boolean);
      if (dates.length) {
        var date = document.createElement("p");
        date.className = "research-record-meta";
        date.textContent = dates.map(function (value) { return value.slice(0, 4); }).join("–");
        item.appendChild(date);
      }

      var description = excerpt(project.metadata.description || project.content, 320);
      if (description) {
        var summary = document.createElement("p");
        summary.textContent = description;
        item.appendChild(summary);
      }
      section.appendChild(item);
    });
  }

  function renderPublications(container, records, recordBase) {
    var section = container.children[1];
    var status = section.querySelector(".research-feed-status");
    var publications = records.filter(function (record) {
      return record && record.metadata && !record.metadata.draft;
    }).sort(function (a, b) {
      var yearDifference = Number(b.metadata.year || 0) - Number(a.metadata.year || 0);
      return yearDifference || Number(b.metadata.month || 0) - Number(a.metadata.month || 0);
    }).slice(0, publicationLimit);

    if (!publications.length) {
      status.textContent = "No publications are currently listed.";
      return;
    }
    status.remove();

    publications.forEach(function (publication) {
      var item = document.createElement("article");
      item.className = "research-record research-publication";
      var heading = document.createElement("h3");
      heading.appendChild(makeLink(publication, publication.title || publication.metadata.title || "Publication", recordBase));
      item.appendChild(heading);

      var citation = [publication.metadata.within, publication.metadata.publisher, publication.metadata.year]
        .filter(function (value) { return value && value !== "None"; })
        .join(", ");
      if (citation) {
        var details = document.createElement("p");
        details.className = "research-record-meta";
        details.textContent = citation;
        item.appendChild(details);
      }
      section.appendChild(item);
    });
  }

  function init() {
    var container = document.querySelector("[data-research-feed]");
    if (!container) return;
    var endpoint = container.getAttribute("data-endpoint");
    var recordBase = container.getAttribute("data-record-base");

    fetch(endpoint, { headers: { Accept: "application/json" } })
      .then(function (response) {
        if (!response.ok) throw new Error("Metadata request failed.");
        return response.json();
      })
      .then(function (data) {
        if (!data || !Array.isArray(data.projects) || !Array.isArray(data.publications)) {
          throw new Error("Metadata collections are missing.");
        }
        renderProjects(container, data.projects, recordBase);
        renderPublications(container, data.publications, recordBase);
      })
      .catch(function () {
        container.querySelectorAll(".research-feed-status").forEach(function (status) {
          status.textContent = "Could not load this list. Visit the ViCoS research profile for the latest records.";
          var link = document.createElement("a");
          link.href = container.getAttribute("data-profile-url");
          link.textContent = " View ViCoS profile.";
          status.appendChild(link);
        });
      });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
}());
