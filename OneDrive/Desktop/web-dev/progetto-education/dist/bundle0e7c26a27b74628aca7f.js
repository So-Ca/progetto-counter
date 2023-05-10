/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/js/utility.js":
/*!***************************!*\
  !*** ./src/js/utility.js ***!
  \***************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "clearBookList": () => (/* binding */ clearBookList),
/* harmony export */   "clearDescription": () => (/* binding */ clearDescription),
/* harmony export */   "createErrMex": () => (/* binding */ createErrMex),
/* harmony export */   "setFont": () => (/* binding */ setFont)
/* harmony export */ });
function setFont(element, subjects) {
  if (subjects && subjects.includes("Horror")) {
    element.style.fontFamily = "Bloodthirsty";
  }
  if (subjects && subjects.includes("fantasy")) {
    element.style.fontFamily = "Alamak";
  }
  if (subjects && (subjects.includes("crime") || subjects.includes("Giallo"))) {
    element.style.fontFamily = "Label";
  }
  if (subjects && (subjects.includes("Fantascienza") || subjects.includes("Scienza"))) {
    element.style.fontFamily = "Squid";
  }
  if (subjects && (subjects.includes("Art") || subjects.includes("Arte"))) {
    element.style.fontFamily = "Riesling";
  }
  if (subjects && (subjects.includes("Novel") || subjects.includes("Romanzo"))) {
    element.style.fontFamily = "Road";
  }
}
function clearBookList() {
  var bookList = document.getElementById("booklist");
  while (bookList.firstChild) {
    bookList.removeChild(bookList.firstChild);
  }
}
function clearDescription() {
  var description = document.getElementById("book-description");
  while (description.firstChild) {
    description.removeChild(description.firstChild);
  }
}
function createErrMex(parent) {
  var p = document.createElement("p");
  var err = document.createElement("div");
  var searchBar = document.getElementById("search-bar").value;
  p.innerHTML = "No result found for: \"".concat(searchBar, "\". <br>  \n    Insert a valid book title or valid category. <br>\n    Make sure you didn't use capital letters. <br>");
  p.style.color = "rgb(128, 14, 14)";
  err.style.border = "3px solid red";
  err.style.borderRadius = "50px";
  err.style.backgroundColor = "rgb(252, 239, 239)";
  parent.appendChild(err);
  err.appendChild(p);
}


/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry need to be wrapped in an IIFE because it need to be isolated against other modules in the chunk.
(() => {
/*!*************************!*\
  !*** ./src/js/index.js ***!
  \*************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _utility_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./utility.js */ "./src/js/utility.js");

document.getElementById("search-bar").addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    searchBooks();
  }
});
function searchBooks() {
  var searchBar = document.getElementById("search-bar").value;
  var url = "https://openlibrary.org/subjects/".concat(searchBar, ".json");
  var bookList = document.getElementById("booklist");
  if (!searchBar) {
    (0,_utility_js__WEBPACK_IMPORTED_MODULE_0__.clearBookList)();
    (0,_utility_js__WEBPACK_IMPORTED_MODULE_0__.clearDescription)();
    return;
  }
  fetch(url).then(function (response) {
    if (!response.ok) {
      throw new Error("Network not response");
    }
    return response.json();
  }).then(function (data) {
    (0,_utility_js__WEBPACK_IMPORTED_MODULE_0__.clearBookList)();
    (0,_utility_js__WEBPACK_IMPORTED_MODULE_0__.clearDescription)();
    data.works.forEach(function (work) {
      var li = document.createElement("li");
      var btn = document.createElement("button");
      var title = document.createTextNode(work.title);
      var authors = document.createTextNode(" - ".concat(work.authors.map(function (author) {
        return author.name;
      }).join(" , ")));
      btn.classList.add("desc-btn");
      btn.innerText = "Description";
      li.appendChild(title);
      li.appendChild(authors);
      li.appendChild(btn);
      li.addEventListener("click", function () {
        bookDescription(work.key);
      });
      bookList.appendChild(li);
    });
    if (data.works.length === 0) {
      (0,_utility_js__WEBPACK_IMPORTED_MODULE_0__.createErrMex)(bookList, searchBar);
    }
  })["catch"](function (error) {
    console.error("Error: ", error);
    (0,_utility_js__WEBPACK_IMPORTED_MODULE_0__.clearBookList)();
    (0,_utility_js__WEBPACK_IMPORTED_MODULE_0__.clearDescription)();
    (0,_utility_js__WEBPACK_IMPORTED_MODULE_0__.createErrMex)(bookList, error.message);
  });
}
function bookDescription(key) {
  var url = "https://openlibrary.org".concat(key, ".json");
  fetch(url).then(function (response) {
    if (!response.ok) {
      throw new Error("Network not response");
    }
    return response.json();
  }).then(function (data) {
    var description = document.getElementById("book-description");
    while (description.firstChild) {
      description.removeChild(description.firstChild);
    }
    var p = document.createElement("p");
    var h2 = document.createElement("h2");
    h2.innerHTML = "".concat(data.title, " <br> Summary:");
    h2.style.textShadow = "-1px 0 #FE8816, 0 1px #ffffff, 1px 0 #ffffff, 0 -1px #FE8816";
    (0,_utility_js__WEBPACK_IMPORTED_MODULE_0__.setFont)(h2, data.subjects);
    description.appendChild(h2);
    if (data.description && data.description.value) {
      p.textContent = JSON.stringify(data.description.value) || "No description available.";
    } else {
      p.textContent = JSON.stringify(data.description) || "No description available.";
    }
    description.appendChild(p);
  });
}
})();

/******/ })()
;
//# sourceMappingURL=bundle0e7c26a27b74628aca7f.js.map