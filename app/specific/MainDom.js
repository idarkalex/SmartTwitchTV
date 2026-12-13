/*
 * SmartTwitchTV - DOM, storage, string and timer helpers
 * Split from Main.js (behaviour unchanged, functions stay global).
 */

function Main_HideElement(element) {
    Main_HideElementWithEle(Main_getElementById(element));
}

function Main_HideElementWithEle(element) {
    if (element) element.classList.add('hide');
}

function Main_ShowElement(element) {
    Main_ShowElementWithEle(Main_getElementById(element));
}

function Main_ShowElementWithEle(element) {
    if (element) element.classList.remove('hide');
}

function Main_isElementShowing(element) {
    return Main_isElementShowingWithEle(Main_getElementById(element));
}

function Main_isElementShowingWithEle(element) {
    return !Main_A_includes_B(Main_GetClassName(element), 'hide');
}

function Main_AddClass(element, mclass) {
    Main_AddClassWithEle(Main_getElementById(element), mclass);
}

function Main_AddClassWithEle(element, mclass) {
    if (element) element.classList.add(mclass);
}

function Main_RemoveClass(element, mclass) {
    Main_RemoveClassWithEle(Main_getElementById(element), mclass);
}

function Main_RemoveClassWithEle(element, mclass) {
    if (element) element.classList.remove(mclass);
}

function Main_innerHTML(div, value) {
    Main_innerHTMLWithEle(Main_getElementById(div), value);
}

function Main_innerHTMLWithEle(elem, value) {
    if (elem) elem.innerHTML = value;
}

function Main_textContent(div, value) {
    Main_textContentWithEle(Main_getElementById(div), value);
}

function Main_textContentWithEle(elem, value) {
    if (elem) elem.textContent = value;
}

function Main_RemoveElement(ele) {
    if (ele) ele.remove();
}

function Main_SetStyle(element, property, value) {
    if (element && element.style) element.style[property] = value;
}

function Main_SetStyleById(id, property, value) {
    var element = Main_getElementById(id);
    if (element && element.style) element.style[property] = value;
}

function Main_GetStyle(element, property) {
    return element && element.style ? element.style[property] : '';
}

function Main_GetClassName(element) {
    return element && element.className ? element.className : '';
}

function Main_replaceClassEmoji(div) {
    var el = Main_getElementById(div);
    if (!el) return;
    var emojiel = el.getElementsByClassName('emoji');
    if (emojiel) {
        var i = 0,
            len = emojiel.length;
        for (i; i < len; i++) emojiel[i].classList.add('emoticon');

        emojiel = el.getElementsByClassName('emoticon');
        i = 0;
        len = emojiel.length;
        for (i; i < len; i++) emojiel[i].classList.remove('emoji');
    }
}

function Main_formatNumber(value) {
    if (!value) return value;
    return (value + '').replace(/\B(?=(\d{3})+(?!\d))/g, STR_NUMBER_SEPARATOR);
}

function Main_GetViewerStrings(value) {
    return value === 1 ? STR_VIEWER : STR_VIEWERS;
}

function Main_GetViewsStrings(value) {
    return value === 1 ? STR_VIEW : STR_VIEWS;
}

function Main_empty(el) {
    Main_emptyWithEle(Main_getElementById(el));
}

function Main_emptyWithEle(el) {
    if (el) {
        while (el.firstChild) el.removeChild(el.firstChild);
    }
}

function Main_getElementById(elemString) {
    return document.getElementById(elemString);
}

function Main_videoCreatedAt(time) {
    //time in '2017-10-27T13:27:27Z' or ms
    time = new Date(time);
    if (Main_IsDayFirst) {
        return time.getDate() + ' ' + STR_MONTHS[time.getMonth()] + ', ' + time.getFullYear();
    } else {
        return STR_MONTHS[time.getMonth()] + ' ' + time.getDate() + ', ' + time.getFullYear();
    }
}

//WithHM = with hour minutes
function Main_videoCreatedAtWithHM(time) {
    //time in '2017-10-27T13:27:27Z' or ms
    var result = Main_videoCreatedAt(time);
    time = new Date(time);
    return result + ' ' + time.getHours() + ':' + Play_lessthanten(time.getMinutes());
}

function Main_setItem(item, value) {
    localStorage.setItem(item, value);
}

function Main_getItemInt(item, default_value) {
    var value = parseInt(localStorage.getItem(item));
    if (value || value === 0) return value;
    return default_value;
}

function Main_getItemString(item, default_value) {
    return localStorage.getItem(item) || default_value;
}

function Main_getItemJson(item, default_value) {
    return JSON.parse(localStorage.getItem(item)) || default_value;
}

function Main_getItemBool(item, default_value) {
    var default_string = default_value.toString();
    return (localStorage.getItem(item) || default_string) === default_string ? default_value : !default_value;
}

function Main_ReplaceLargeFont(text) {
    if (!text) return '';

    return text.replace(/[^\x00-\x7F]/g, function (match) {
        return '<span style="font-size: 0.8em;">' + match + '</span>';
    });
}

//Only works on vectors, matrixs and etc need to use JSON.parse(JSON.stringify(array)) to prevent keeping the iner obj references
function Main_Slice(arrayTocopy) {
    if (!arrayTocopy) return [];

    var array;
    //slice may crash RangeError: Maximum call stack size exceeded
    try {
        array = arrayTocopy.slice();
    } catch (e) {
        array = [];

        var i = 0,
            len = arrayTocopy.length;
        for (i; i < len; i++) {
            array.push(arrayTocopy[i]);
        }

        console.trace('Main_Slice ' + e);
    }
    return array;
}

function Main_A_includes_B(A, B) {
    return A ? A.indexOf(B) !== -1 : false;
}

function Main_A_equals_B(A, B) {
    // jshint ignore:line
    return A === B;
}

function Main_A_equals_B_No_Case(A, B) {
    // jshint ignore:line
    return (A ? A.toLowerCase() : null) === (B ? B.toLowerCase() : null);
}

function Main_endsWith(str, suffix) {
    return str && suffix && str.indexOf(suffix, str.length - suffix.length) !== -1;
}

function Main_startsWith(str, suffix) {
    return str && !str.indexOf(suffix);
}

function Main_Log(text) {
    var timestamp = Main_LogDate(new Date());
    if (Main_isDebug) {
        text = text + ' ' + timestamp;
        console.log(text);
        OSInterface_LongLog(text);
    }
    Main_LogBuffer.push(timestamp + ' ' + text);
    if (Main_LogBuffer.length > Main_LogBufferMax) Main_LogBuffer.shift();
}

function Main_LogDate(date) {
    return date.toLocaleTimeString([], {hour12: false}) + '.' + date.getMilliseconds();
}

function Main_addEventListener(type, fun) {
    Main_removeEventListener(type, fun);
    Main_body.addEventListener(type, fun);
}

function Main_removeEventListener(type, fun) {
    Main_body.removeEventListener(type, fun);
}

function Main_setTimeout(fun, timeout, id) {
    Main_clearTimeout(id);
    if (timeout && timeout > 0) return window.setTimeout(fun, timeout);
    else return window.setTimeout(fun);
}

function Main_clearTimeout(id) {
    window.clearTimeout(id);
}

function Main_setInterval(fun, timeout, id) {
    Main_clearInterval(id);
    if (timeout && timeout > 0) return window.setInterval(fun, timeout);
}

function Main_clearInterval(id) {
    window.clearInterval(id);
}

function Main_trimObject(obj, sizeLimit) {
    var keys = Object.keys(obj);
    var excess = keys.length - sizeLimit;

    if (excess > 0) {
        for (var i = 0; i < excess; i++) {
            delete obj[keys[i]];
        }
    }

    return obj;
}

function Main_removeMissingProps(obj, referenceArray) {
    var i,
        refIds = {},
        key;

    // Build a lookup map of reference IDs for faster checks
    for (i = 0; i < referenceArray.length; i++) {
        refIds[referenceArray[i].id] = true;
    }

    // Iterate over object keys and remove those not in reference
    for (key in obj) {
        if (obj.hasOwnProperty(key)) {
            if (!refIds.hasOwnProperty(key)) {
                delete obj[key];
            }
        }
    }

    return obj;
}
