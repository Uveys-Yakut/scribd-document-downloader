const download_button_innerHTML =
    '<span class="Icon-module_wrapper_LUeQrI ButtonCore-module_leftIcon_UY4PTP ButtonCore-module_icon_L-8QAf">' +
    '<svg width="16" height="16" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" focusable="false">' +
    '<path fill-rule="evenodd" clip-rule="evenodd" d="M7 7.586V1h2v6.586l2.293-2.293 1.414 1.414-4 4-.707.707-.707-.707-4-4 1.414-1.414L7 7.586ZM0 12v-2h2v2a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-2h2v2a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3Z" fill="currentColor"></path>' +
    '</svg></span>' +
    '<span class="ButtonCore-module_children_8a9B71">Download</span>';


if (!document.getElementById("scribd-ext-style")) {
    const style = document.createElement("style");
    style.id = "scribd-ext-style";

    style.textContent = `
  .scribd-ext-wrapper {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 10px;
      padding: 10px 12px;
      background: #faf9f5;
      border-bottom: 1px solid #dedede;
      z-index: 9999;
  }

  .scribd-ext-title-wrapper {
      display: flex;
      align-items: center;
      gap: 8px;
  }

  .scribd-ext-icon {
      width: 35px;
      height: 35px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.08);
      border-radius: 8px;
  }

  .scribd-ext-title {
      color: #282828;
      font-size: large;
      font-weight: 600;
  }

  .scribd-ext-button {
      width: 50%;
      height: 40px;
      max-width: 200px;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0 12px;
      background: rgb(9,134,71);
      color: rgb(250,249,245);
      border: 1px solid rgb(222,222,222);
      border-radius: 8px;
      box-shadow: rgba(0,0,0,0.08) 0px 2px 4px;
      cursor: pointer;
      font-weight: 600;
      transition: 0.2s ease-in-out;
  }

  .scribd-ext-button:hover:not(:disabled) {
      background: #076938;
      opacity: 0.9;
  }

  .scribd-ext-button:disabled {
      opacity: 0.6;
      cursor: not-allowed;
  }
  `;

    document.head.appendChild(style);
}


const scribd_download_wrapper = document.createElement("div");
const ext_title_wrapper = document.createElement("div");
const ext_icon = document.createElement("img");
const ext_title = document.createElement("span");
const download_button = document.createElement("button");

let preparingInterval = null;
let savingAnimationInterval;

scribd_download_wrapper.classList.add("scribd-ext-wrapper");
ext_title_wrapper.classList.add("scribd-ext-title-wrapper");
ext_icon.classList.add("scribd-ext-icon");
ext_title.classList.add("scribd-ext-title");
download_button.classList.add("scribd-ext-button");

ext_title.textContent = "Scribd Document Downloader";

download_button.id = "scribdDownloadButton";
download_button.disabled = true;
download_button.textContent = "Preparing...";

function startPreparingAnimation() {
    let dots = 0;
    preparingInterval = setInterval(() => {
        dots = (dots + 1) % 4;
        download_button.textContent = "Preparing" + ".".repeat(dots);
    }, 500);
}

function stopPreparingAnimation() {
    if (preparingInterval) {
        clearInterval(preparingInterval);
        preparingInterval = null;
    }
}


function startSavingAnimation(message) {
    const dots = ["", ".", "..", "..."];
    let i = 0;

    download_button.disabled = true;

    savingAnimationInterval = setInterval(() => {
        download_button.textContent = `${message}${dots[i % dots.length]}`;
        i++;
    }, 500);
}

function stopSavingAnimation() {
    clearInterval(savingAnimationInterval);
    download_button.innerHTML = download_button_innerHTML;
    download_button.disabled = false;
}

startPreparingAnimation();

ext_icon.src =
    "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAAAXNSR0IB2cksfwAAJuhJREFUeJzVXWuwHVWVvs4Pq6yyrLLKH1ZZZZU//OEPyyprxgJhBEUR5KEIAQIkN++EvJObJ0kwEEBAMIkDKlAoio9iHGWgBovxPeKMOD5gSiLyyDv3Jje5uTe599zzPrunv7X32r16n919+pzT59zQVV91n36uvda311p79+59BgZyXp555sW37dt3+O3FYvHdhWL5/VPF2kcqleoXqtXq9nD9vWqt9j+1ev21er2+v95oHA5xnKAawwnboyFONVRjLIIax7p5fxx0bXQPuo+A/c33cs/zPcOex/KlyuiDvUf0XNwj1Eeol5er9cZz5Upl73S1tKhQKJw3VSx+YHR09D3jhcI7oNu87ZXLAsEg4OTk5IdL5fLscrW6MzT0s8aQ1bDg4SosrgqXoOFHuISnaAR1P3COAa7Jcp7veOq1aZDPNtvYC8j92MuQsgRBkAhazJrvWauH92s0zobrP1QqlfvDSjSnVK58dGJi4p3nDBlg+GK5elUo4KMQNLR0gQ1uFy5k0LCKoZ+i8EQQgzRFnWuoG2L3+jmkI9UowkuEFewJVLTJydK7Zszww8On/2G6WLoYLt24t3rrQkQ1g1jeyAZWcMNzjJXDv1Fr6oZ8bKDYvcw1DXONe3236CWBldADeYZG45UwXCxDyO2b4fEwuPrQHT0F966EYF6hY9uRB2gYY4UEUoVKvSVC6ifu9x1L2u/eK+28JhRrGmK7XK17SdlrsH9FxavVGs8jX+g5EZDYha5+BRKWhqg97Qitc4GaGpsqqRf+NhE8+cczau9vp9W9vz63cd9/jlvc88ywuvfJo8Hufz0QPPW7keDMdJnKxLFbeqB+wHiw40i0S5XK+3pi/ML09AcRexDjOy2criEV9erIVABFXvbQaXXBAwV1wZ6iumB3lXD+noo6b2+RQPv3xLcZOA/ga/g8F+fvqdpzXfC1TfcysljgmZDzzjF1wY5hdf6WQ+qjy/+i/nHJi+rSXW8okHh8uhSavmxDSz8JIEgQOtTa0/AGuSaJaMpVq7Xf4AHduLh6Xdf85U8cVp/cc1YYqdLCaNWmfX5Dtz6vU7gE+KeVrxAB8BtEBgnK1VJTDtJvUEgIk/HcSDA1Xf4QEj2VhYUtjiPWwn1+Yk/BMVZkvMgTxH+7+5oNnn5NGvg8dy3J5BLgY+tfIy+A35/cXVCf2n1S/fil8QA5ASerYYajgmBmiAASwHZdGR9uPzT+C503c+JNvZePFQIoyq3ZTS43A9KM2S4B0u5hje8hALwAfl+0Z4o82qUPThIJiqVSSICi9QRZKk8vAK/dMQmQTFBnTk7tXNwDtf/Cr1ZtzMd2r+EjT9J+edxeb+L/RQ9OJRIAHo1JwOEALQWEvH71E3g9crigZxE9sm0ZH507pXLlIcT8rg2PnrdwQWyc/40jMcP0gwBdE8gQ4MJ7kwkA4zMJsAYJ4Akmp6dMOChSghjMQDiADdFJl7nTCB086GVC5063iYwSBED8lwR4q4AM+5USEeATd0+megDyAmE+AHxu9zH187+fCdDPMZNJoemcOotuZNi2JQGK5fJ7ETu4azoPAkAJaCszAS76SuUtAxiTCdAqBEgCYB9IAE+gm4g1+86g3ySgUBAm8pn6CNCZkKVbNysBUGgkRZIAn7y/leJLdE6nSDRmxmt9v6n2pxAAYMMTCcJ8AGsOB5QTNCoUDvgFWD9JAJviJV1q0xCvHeH6c2NeCOrqnSrHCHDJfWkG6M74eQMEuORevX3xHekEkERgoNVzzUOj6vl942E4qJInyMO7dkiCcXh4r/HBjEq1+jjCVfJN2hMaF6D2IxmCG8xCgHMNTAB4AJcA563Ypy7cfNi6fxkGZDhAIolw8NsDkwE6i7QnqOjcoAv9tgt4Y4zJ8OYCaPNjgEYoQn4PDAs4XZzuKQF6TaY0AsT6AUStjxEhbD5e8lUNkACeAAkxd4s3+ugNlCbBMF7mNdX+aq2+Be+b83wg3D97AHQBgwCk0ByMhntI9JIEaR4gjQC2f0Acu+aho7qzqFbX7w4aqqN8QDnrNipltSkXQBsRr3fzbKqYzDNGgAUPHWky3FsFn7pr2hIAbr8VATgfkN4AXgA9iyABmojQDbUOTK9hfpUv5fW86RyK5QIYZoSRJrm6mxQCXHpP1aDSMVArrYHu7fw+WdEtASwRTOuAcwIkhvYFUs9bBmaQTBgGitXi5db9646ffN0/4CMAG14T4a0DJsBFtx0nAvzzujdjBJAkcBNCud8NB7qzqBr1GKYm4fkATUKM66BkEKNIqO3fg5EsMQKcLVgCXH53OZhpg2ZH1UuAC1e/bgnguvo0Aritg+vCvAiJYZidm3f6lRx7Df33wYIWHwaX0igfDCLoBdOSPEAaAaBo+fuyuyP49uNe7jHs4/38LN858r4UUjxI8gBMACSEPlefRgC5H3kB+gngCXQoqPSl6xjjCSkPQPcgmn89eUi9EesHAAGuvKsSXPblsvIZJZ4XVO3xViSI7RP39sElnNyv11UlcxQ+9tkvTQWX7DitPr1lJLh4wyEiwMeXv0q5AOI6DIk1mn3S0Im5gCAArgMJ8LqcxhOErQP9AimP8QT+6zGyC98cUPu/F/G/FQG4lrq1tVMkXS/3+wjhnpt0nyQCoC+APIMxLAya5A1cApDxnZyAE0P9Grl3bxBhG4z0ohZAr15Q+EIAE+DKu8pB/qjkiLJYl4Mrbi94CYAwgDX6CWBEDAqJufsH/ckhdxAxEdBljO0bHxsx3cY1Cge9IgA6/PDF1gDG9ufZ+xc9QDcDuSdQEkAqNtmQM2n8ZjKAAJ/dNm5JgFYASHDholfUxxf8H62RG4AA3POHbYmk/S6WfGeMBs66H9DkTYBirTY0EGaDs/pJgKvurKl0A7dr/LTamy8JEAZAAvYCIAFqP5PgY4N/8WP+n9J/G5w/72VaX772L+oP+0ZNv0AvPUBl9wC+LOkFAQAMiZLvArIRII8anx8BIK+WuTkMsBf4xNKIBGzErHDPx+/Pr39J/f6vo6ZPoKcEeJTe/6tePCDQiUZputrkAa66sxz0EjCWXLd7LYDEz0c81wsAn1oeJwEjjQw4loSIAL0bQNLQfQE/GMBXpz0hgAkBGAsAoCNocPeoJcDn79DAb97Ogl6TR5LABR+TJLhs6LD69Ko3CSABQ5IhzdgMDg0uAdAo7BUBMOgXBNjdKw+A5gxCAAaDoI0rCfCFnRVCmrH5HD5PEqeXSCMHjiMUXL3tLJHgig0niASfWXuASABvwB6BiSDDQxoB+BwmAHKAXg0jQwio1uo/RzPwofwJoMwDdA6AjHblv7yqoDSfcYFrbo/gHmsX8hk+UiWRLCshWU4mwlUbTykiwrphJT1CO0SQ+5EEPv/iqO4PUA0zp0H+BKjVGr9ADvBw3kkgfQEcNMgDwPXvfHxfcOm614gAUNwXd1YJ0uitwNdkQSf3lSRo515Mgs9vGo8R4dI1hwhpRPCRgfejwoycnqbeQI1arm8LLQHIA2QgQDsMBGPRlYnhT/h69rKhN5VLgGu/1IzrdlQIvmOANJB7zDUa708ynHutNLzv2WkkgMxfvK0QXLNZEwEkYCJcse6IlwhpXgH70MJAxcFLIj2WsNobAvTKA0BouH64MxifCUDK2hkZ3EeAWWb/LLEtjZBGAPe+fE8X8rhLIB8JfddLMjEJAJCAYUMDe4WVB2yeIFsPbgsC+rpsyxGqQDRwJKjHQuw5TABF7f83j00Fi+4JCxHWfk6QmACt4CNHO0iq6VnDwnUe0qXBJcis7aUYGWRoYI8AIiSFB2zjGAhw/Z371Z/emAj4M7O8Rg71hAA8AQRmznjk2aPBlWEBkBSxC4RCoJwmmJruPSaPZ0F4fswYAlnI1+k18lomgRsaksKDzyug0oAAwF2Pj1A+0A0BVBIB0BuUFwF4jp4XXjqlbr7jYHDFJp0VsweYddt0cMO2uHFv3FZt2ufbf/32amZIg8j9WQ2adK9OyMDyE/k3T8XIEEsaQxIwoCtJAFQktAp46FiuHgCzfnRLAEW1v0auH21+TJ9y9cYTitvIzHImwI23Vez6pq3lJuAYg3+DEFmRRIy0c7LctxOPIEGEDnUAIjABYk1I0XpA6ITumAQIp8dGinbYWLd9A4YAz+dDAKXsN4Co/XBtYC1IIEMACs5GZRJIQ0ti8H5st2P8rASQ57V7f9993DDEuM75TQQwcMMDk4ErDgA9Yv/Vm0corOrh5N03CS0BipXKk917AD2ECd+/gakkcGh8NwfweQBfbY8Z/1wiAMvjwjlPloFBRt8u1pIMJjQwGa4dGqNKBN0hjALQ6awth6llFX1Q0v53AZIA1BOYFwEQm7773KGAjc+gRMfENhRUKm721kpMsfg9e2stpkzex/vZaLxPHvMZtokACUbLklu4z/TJxc+R+YsMYeQtxH5LEEGI6zefCSQBUPsBEGTjI6/HpqbrOgfIgwBwSnjbt3LXvoCEDQ0PIlwzdDyRANKwetupUWadZOQmI6TUyE5qsQ9JBGDZeM01vimcmefjPJ+XsGQI9RQjgKlM8A5Irv/6xpmAB492TQB8LNgNASAEYv/TvzpJzOXEhgReO+wlABubjS+TQfy+aUuNECdJBH0s2QPw9S6aiOJ4I0ba9VmActy8pUSQ5YrKU0k8B+sYAdYdiXnUazccV5ifUHqBTsJAlwTg+KNjPzJ/tFVJwDB+SYGvXn1UXbnykCWAW2gJPnbzlopFXHlpiAxA122pRfcw26xgF9gvn8nXyHvo62sJz4yThsq3pUjwlSf6XfKgYgkAoBLBk2rjn6S8as3XRqijjZqFqrMvinIJAXpe6xoNX5q/46BOYEIh2fgkuCHA5249oGZvnIoVnhUklUXbMIzZZ3+nIK3WumAjRKQzvzNenwl8f1+Z7P5KIhF8BIBeKTkMQwKSQfQL4D0BvSNQ9Y4IgJlgOiYAG79aL2j3v+44CUiChoDQEN4lQFQDSsGczXHcsrlCa6ks/PZ5jbji4gTAfdLAz9bbeKbeL6+f47kuzeju/a281gv45JceJyKLjwCWBIYI6GuhSajshBN9JgAejPCD17237RlW167XglkSrD+Z6gHY2GwI+Vu6Tb1PG0QqjI3kGg+YI47N3VS18Bk1era8pmzX8vo0AkTnuS4+2dUneQHoCXrzEsDoFx6XXhebSbj6ngSSBwgfjlh009qRyPiAMT57gZgHCBneqoZ2C6nMOexVwudGho0IIQ3M++ZsmtboQgbXq7UjN/TE3tOGgPUnIw8QAh4Xk21rD9BZCOiaAMC//9dY4Bqfcc0aU4hbNQHQSogMo5UCo/SSAFAmG94aVoDzjMgDlGxNZhLMceRkD4T7tzK+lMk9xxcG8Uz2AKg40KGPABQGHjoQ6CFj1f4TAO4fD0fbH8LcsPaUBdgJuATQIaBklJy/4V0DMG69bUzd/uDrwX27jzYBSgT491cePhzs/Nrfg5U7jokQULZglx1tl+yxNAL4fruG5/uwBwABsLaVyiHA7PWvUNdwDiGg/RvUzWtfCAGju17gunWjRIBrVx6zBJizfioY3Fgm6FpZsmveTkc1E+ZtqFgs2VoMnnr2BCkq8CwqsN2pdkFoQ5aNa+W9AJY/DfOGNLicPvjOZ0BPrDfoELpknfI2SIDQi8G2+hOyPnsAvPlDjxRq+g2rjsdcvyTANSuOxAggFSONnlWh9HtDJWbsVgT47xfHAjO8OtMCl4rcZsUOhwBD5SZCSGK4hpQyy7K42+0SgAHdo/s9+9BxlS8BvvWD17X7DwngCucSAGACzB8q2YJjmwu+ANuhMhesL1vYY+sj5S9cX7NruS3XDBgRBDCJUqYF5+4/OB0MbfMbuwlDyYS1hjXnobyyzFIHfH4WD0BeN/QCCG2dvBqOCFCt/qCjHCDk3aYHXrEEmL06ygPgmqhlEBaCsOQgFWbemslYgV2XCI+QxcUmuVIGkwdkWLW5GLzwwunA9Ja1TQAmmUssKYdPLp9svnO956wtBKw7qkSGBNCt1DOAXMWEt/4SAP3/a+6IPIAUiglAocEhgGS/rA3uduLxDDWyHwQA3JrsejQpt698ScddAkCPFGoNAZgEWIMAE+MzkAOg/x/ZNQRjoVgwNj4AwzMBUDAuNBtJbvvA7j/pdxp6SoBQjoXrSqllYFnpeEo52ej8WxIAgB5Jp4IADNjg9dfO9pcAWJAk4eE3rTrZJBT2AewBOAmEB4DSFoWF7AdcApjWTmsChOf6CADZJbLIsHRdpW25QQCq9bceIxABPHoGBjcMq1/+7njQVwKgCfjHP44Fi4dOqltWeARbcYIgQwAAAvTL+IS15YgA5mulTgnQT7lBLjY+E8BXyZgAP3lupCMCdDUi6Be/GlEggI+VVsCQBCgAE2D+yknVbg3KkwBZjO8SYNGassJ9CNg2v/Mug71feP8kArBn5e25K05TaPj2j47BKP0lwE9/Oqzmrx1Tc5drg8MTACwkhwBJAPIAQom07pHhgSVrKpYAQZDN/RMBRA6wWBLAhTFcjCBr47L4QgDlDkOlJnklybjyWAKEv6VucyNAp0ngM8+OagJACAizapQgSUBCLx1WNy4+Yj2AVBSUgHiXtzeA4QEoPyJAkJUA1LfOBMB9QAKsXfLaWusQo1V5Yl5wrYdEIaA3JgCHVNYrVzYmwJM/HOlvEggg7pDRDQFIIBBg+QkrILabPIAo5GJWaAssTjh3sTwmDJBAgEzGh24wPdv+/QW1blN0L0sAt7b7PESbZbIEM9ejosgQAD36SADdQ+cgAP8LBZchMwGSQ0D6TeAB8HAIK1lp2RmGBgjOtd8lACtg6epKDHKfe478vVgojowd7pPGaiZAyxBgy00ewEcAY6DFDvkkAVkWV063nG6ZJYFIp8YDwOhUqWTFWtGKAG14gG5zAAhrhQGWj8U8AAhw/YIDhCXLCy2NnhVsfJccdK91Zn+4hhFT+gG8xMc7dg4BrZ4vCZgHcF9JADY+9Eoweh5cdtKuZ4QAv/nZCWoFQIgYAQQJOP4zAVCwZSuzKwPnJp3v1vYkElkCZB40ob9y8hFAyiNzA0DKmSa3r4zuPugJegOgQ679ro6xXrTceIBOc4BOCfDSixNEAGKiYKaPAEwCeIDlKyoEFHzlipJdr1pZCFywIvkaCWl4XjMJpEE6IkCCB2BZsHZrv5Stlcw+jyGvRahk3TEBfDrGet7S4xSOOyFAV81AdD8yATjmM7CP9ntCABtVKtO3j9e+GohjWTwHwATQr0yzvDWLcoBNG0oxA3br3ptylAQvAD3dsvCoJYCtZA6wHx4A3rhd+3VNgLGTJXoRsWCpI5yJS1kIkASXBO0CHoUBI4IAqNXdEqATWTpBJgKEeobuVw2Nqb/++Uy/CaDo+7RNmw6pRUtONQnIBCD3FRbEJUCSUl3DY71iebnJtSa5WMbqlcUAkATA+IVuCQBZpDy9QhYCUO0PdQ8CnBydzli2phyg86+DMRPI7dv+Zo0NNkogNgGDi0ISzDusbp67X926dJJqJSsyC9jgyAmwLWs3wIaW27hu1bKyWr1sOiJA5u/olO0IwrW4B8uRJKN8viu3j0Dyfr77MgEA6I/0mKBjVEIMzevIA9Qbz3U8PwCSqq898HcrDNjoCgjh0wjgGpOPuSRZtfxsYqLI4FqPbb4XDGBDQCN7DoAxdkwAlgFEkM9Ke74kTRIB5HF3P/SURADEfKljVMJO/meoawIgptILoUXJBMjDA5Dhw9o8tPaU+uF3Tqlnnym0xDf2nibSwCCWAEHWqdcNAUwIYOI99OC4evpHk4S0Z+M4ZIXMuLZXBMAaOn/80deC+AxifSQARqIsW3CUBAIRACYCr10CsHvOSgB25T99+kyAWUcx96BG3QKjkwD+Dbkee/gIXbd56KxIAjMqB28DQwLgWhAJxsf0LPgWTz6Xgf0Apm/BlG4//5kmIIetdgjPBFgwfzhGANLlsgiLFh5XSxeN0Wv5Tv7wq/sQEOgJodau0GEAwjBgfMLCZg/QjvHZ/QNQKp7X6otYVGEkfJilHCGqfQKYdwFhCMC1D+w6RS2etBwCsqAW0uzeoWi//9WE9kAmFLSNxVMxArielT3ArYt1/G+H3E0EwN+HaQK0mUWaQqOmoebD8NILpHmAdrBmqQ4Bu7afVH975TR9jNowf7KoEg2o/40TynniWyeCdj0AynXkYEE9/vVxNXK0YP7jN/kPnEgXmCchlA3XwWNQPtAm2aUHmD8YhQBUJHgB1ivrGPG/m8/DHQK07wGQCL768hSFAar5xi0xGfCbmGwIAGZDKcCapZVsWKJDAK4FCeDy4O7p41SaQ7esXPnpmyUzeQKmqkczqZ1WAK7HdQgl9g+cnOvxTP5CWk+Nq/MGeAzIC4C8sixc9laQHgBr6JHAnjXEsgUnySvqz8P95Ui3X2Cmi++CAFhDuauXHSPWJhFg/pxDat7NmgBaMcnG9h8rEdYurqgdm46rP//vCXLzero0/8eRRE9jNJrFrM2x83y9RBPJzBfSCEuo+ffuOkFlTCpfuwSAF5AEYA8L/cL9Iy/RFaBV2ZqPYyf+L7JzApgxdoi1cLMgAAtncwEPAdiYbu3wk6EUx6IptX5RRX05Fg7Y5Te8Bmy3XC7q4l87JBG0l1HW7e+5d5Rka5Y7PwJwxULtf/CeN8lD6aWDVoAmwI+7CwGB/qdLfHkDLyA9QEsC+AzsIHKj+vz1i6aJBNiGqwUJtFEq1hOQaw70xFV5/NuGJID1OCb/gRdCjoBmJ+Sy8qJsPrQMebqsaQSA8VH74f5BPl39O/v7eUuA7pSkyBXB/UE4lwAoBBOAjOczdpOiPMdDBSEEYJvX1hOYP1/WeYE2UC8IwG5ff5KtjY+az6TkMJUFsXKaMjEkAZYMHrPun/WLMIiXcXXT6uikXBEBcpgrGDHwe98+SIKzoIAkACeBrWp9GqSS4A3gcu/eejzWOqCYyN4pp//bUSacUNJpsn00De+/4yDJQJ5JEJPh/paG7ogA84+TXtHy6qT7N14mQ4A8ZgvHAkaiB0zmAa1zgG4IUFEbFk6Q8uF98HzbOgj07CX5EEDFCAC3j8T3m/cdNSScjmK/z8iCCE2EaIMAMDx0i1D7y+eGVfau7RYEyPqPIa0IAMWDmeym2AtIAsBVNrlBU3hdkzRcQydjWg0t0LkBXPH+V6fMv2vUyBN0/187ymTZdTsZNoyP/oEN8yfts125soaBxPAQ6gmGZwJQzZ+vc4C7d75GTVT9drM7DxBW/qfyIUCgYxGyYTCUjW8JEBbER4B4be6EABpsCCSGIAEZ3/QTdOsBYHxONJF1o5MH5YC8+rnN8mQ1dNK5uP/iuUcIkgBI/jASS5ev89rfMwKg9v3oyTgBiMkJHkAqYuMCDShWHuP9QBoBNszX3gA5AYjILYNuCcDeBMbnmK9DT/R8yJwkf5rxZeiIeUUfAUzTj8Ncd54t5xCg76cTLyRHm1Yf1AQIBUchJAFgJDLYwrhxJdKOJV4TEmDjfE0EhAOQQE+kWDZz7GfPB/hDUv4DDJTp0d3HLckYTL4kT+CSQ5aNPZ7vWkkAAD2teOeCVkf0Z5Lde4AcCRABCkMblUKBQwCO2Yx2jZyK0PgMGOqRB6J+fO0NypmVRh7NhBHU/O9+4yTVeiYZwCRuhTSSJ0ESAMaH64dn1S9+VELXb4choFyp7M2TAFAeEiW4KwiPQiy85U0igKtAJkETIYQxk4zsPWbWeA57Ak2ComrnnTknfFD4d/YOU8IH8jY9P0merPJ7AD1wEsgEQOjRYc1+4p6DnQwB8vnrWCVu3NATSP35DIUCJgAAo2yeVyFsCgubBRvFdtq1UolbBksEGG7vtpMRCSiZK5rWQRQSUAH4xRJNf2deJ3/1bm18vi8/38Um4RHo+fPKdr8kAZfBldctG7wNEwCeFANvEPvzMn4OBEgXhP8+BqNVYHiEAJcAWSAVJpWKbYIxtKtQeQ8oE+EAcZw7ckxFEgSo23/n5IQPTVpcm1XOpOcn7d/kIQCTGaTjEIAxDZT4ddjj15IAeYcA9gJQKEbLoADSA2xKqUkurKEdWBKAAJYMfsPgnK2DE+pbu0fNa+GKNTa/3OEmI//bOYaewfhMLpalHfK2Ux5ZJiKtIQDa/HowSrHrjp9EAuSdBDIBlKlZeE+AgmgCTFIht86tWoN5FRIeI8zzhwO7XuAPB/b6EFsHyzYcwBOgdtOfMNZNZ5Eq220QgBM+6V1kCJL3zoqm8optvifO4fMg67a1B6iLmwa/mGl58yYAvwvYnTcBJNAqwCAONGO2Dk4RuOZKhci13T/Xcf3iutSa5iEAYeEp+xqVB3lQXiCGkN0Wtlz4ua5X6cj4g1EZ2MAxss9lL6V1Q+eEcmJYGZqxvbKLJMD9vSOAUvyHUviaePvC00YJJb2GNxhMdovSQzSd16YBoGh+Ntr0mgQVO5Dz+18/ag0gayMZKAvcZ8+NjEuYGy8Xlz/yiBEJnv3eCA18zaMjK40AmCIQg0J35pld+h6k/0y6pp7/txFNAngBUXCNSqIyYcQmhNdum1MhkMHEsaRrt88pme0J9dSjxyknQMyHwlHrJDlj92RCZCVDjBiCACRTya753nwOdIP2PrxR1JXdG9vgxvgoaKBYqw11MqKkE2+A16i/fnaM3CyHAuv2jEJkPGyCjwgJ5GAwSQAQQK+niQSP3XNGfWePVjz2yXNj5GoDNuY7RGgmackQcopkAQH/4/tjZPzI6O46RwIo8gCPD0yXSgt66WokEGvh2kCCnYOjpOAdcydpTUpi5cxNqHWmpriKdPclEUASgRVPyh8sec+zciXU/u23aGT1BvRscw0TkUgWyoDvHqKa3zuPLAmABsBAsVq8vBceQHkfql+vIrlBONi1bIyMoWtks/GyEMDrHTIQIMngPgIkGf/2mzXYqK3A5wMgPuSD90EI0sbvLwEQ/tEM/Cg6v/rhAbj3jT8qwXftD64/QQTQKMVqia0pCb+tQVPOTwSel9FwuUGUEwRABUBFYLevO6R6b3z9rEDB+w9MFYsfCLP0Qj8IIMFj+PBdAWLx7XPG/bW1B4boxzOSCMCuH13UeLfPQ9n6rv+QAtPF0sUDxXL5vbV6/bWZEACeAGMI0Nulm2ETmY0DN/qlmzTaccNp3oPB9wWy3i/LNWx8DCfDyx20jDr9sicH/denpssfGpicLL1LTxnfD9cTQQXRtwW661g3E7986wlyj1xjSKGhy5QG7xY7Z1div9PunWZ0GdNj18zRGT6eg7JwzIfL//ETh2y8j+YvzkP37d0jJN5ooVh+/8C+fYffXq3Vt8yEG5LCQxn8hQ1ewYIIrFzXYL0gQRKkkZMM7rsG9wdJsL57wWl6F4Fwx93O+Ri9c+CzsGKx+O6BZ5558W2lcnn2TOQBMQKYYWU8CAPxEXESfQZZlN6NkTslkET8mPZYyGuQ5KJbl95GonxmdPFMuH0GDW2vVrej8g9gQUsgzANeZkO0Y7i8vQA2+Ksb9NL96bcTatfiI2rnTQUKCaTwcJvgGKEdNBuz1ME1lWZ5aF0imSG7/sC0Zj+mTf6q2Y9edNOHFCyi0qPyEwEmJibeiVeDLGRvDNwZEBZABOQHqE13DZ6xfQeoYVD2nTc018h2SJCVAPqckr3mzhuK1uDYhmy71+p2PQxPcxmIL4vyQjsE8uu0/vJUsfaRAV5MGFgHZvSnW7gdtpqROuEaRMBHEd/fc4oUrQmQzWjx7VZo414hASALZIJsPGEDj0PMYqxuDdqePlUdXcDjhcI7BuSCjDBk6+G6io8766dwfuU0Yi0F/iIZ4/+5SxkeADXwzhunzHYENp67Pw1JBKBn2OcU6dnov4csICf34tG3BB3+pWtPdUlD39R4sVy9asBd4AXCMPCwTsRm3vWnQ0/khD4EKH/vxhEbg10SxA3YCQFK1sXj2K6bJugZaKUgq0eN16+V47GdPk6d0ZZVM/RcBvWXbfLnLqOjo+8JBT+V5+jTnhVGKdt3jniL17uIwdZQszongA+4H4wPoNOKhmrVa6Y9r5o8pQpm3nt6dFb31n43FwgJUG14CtUK/S0wf7JthnSGmTZi8GN3jOlaaojQieHJ2LP4d1Fvh7X+m1vH6RkYQMKfoushW/mVp5fA1LDDw6f/IZEAWKhruNb4ha+L8txiNFeyaBAqT9iALBydLzAaQgOTwWdkH2xOYQDP8pNHxqmTCpl9NLq4N1l+LwDPXigUzks1PhYwJMwSZ6GrkOPYuV9AZQdOolYiLiM+I05nMXgacA+053WSx6jNaEdO28YPPXqs46fVghMxWBQXvjUIEJGAe9lopq+QCF+/6w3rDbIanWs9rkWsp5nC6uzyVdOHJecyEPcxHRz1+7ezlCqV92HUqO3M6GA6Up+R8jS4u4+bi4Ht0VTUZERXLFoK3HxrZXy069HEpJc2sVnC5BCtc7NSKF6bBW966bVvJwvGCmBKcWrTBnWTeSvVSYI4U4rgBBFz+CGORwliMUrwzDbyBXTo8EQT3LzjMs90mdqBfufQGEPWb7t8O1kK09MfrFZrv+F8gHGuNxMjRSg7+ARzDeObRfTTS09A2+E+eAqK9ealFH0neI615TOVmQgbGr9S+UzLrD/LMjk5+WGQALUCIcHOwvUWyIKj9+3KZPBlyuYxCon7DdC8szOLGMLwJ2NvBQLwtxfkqenj1vp+1PxcjM8LRo/gTybpfYFLAP7aUiwzrRSvouxXwDX7ggngRE837+IzhJ6r5CZGm4UnxWzoCS3+kLvxecEAgrB1sAIMc6dRddE+CfowEta0DqLRtwJitu8Ysftq2Ow6cKeyRcXEzO94td9VzG+1oImIh2BECTUTVToRYqQwwuefQ2S7V8MhqDKyNDxy9tfwcUj9xGcqlV5XSbIenq6WFmF4X88M7yMCkgy8XMAbJgo9GQiggl4QILtiXQ/lk3OmDB949JNEANNHcxyvdtHG72mtT1vMYJI5GFhqQkM1q0dIU3xekz2TUh132alM7cCdrTztXlnlo+y+0Tgbet8X0FGHrt2exPp2F7AP7gcdDuVKZRmSRbilOr1Uqtl+es6qeQ4eG3sVv1Wrx7p0owmg/aAeuZTj8jye41e/p29WuJsT0BwCjUam+/ue5crvloXl4P7L2LMbkYzkWVXjFN7P4EsedNOjaZ65W7ffCxgJMqAnES0HjD3DN2hgbViQYSQrIIb+/FmHDWuguiAGG8VM+2oRI404Pwmxa5UXtqPLAb9k8sqQBS6xGo3YS6QoNOrztE5IP4fZ4Aiz6JDDq3oYPW9X///Go50Y9rtUAAAAAABJRU5ErkJggg==";


ext_title_wrapper.appendChild(ext_icon);
ext_title_wrapper.appendChild(ext_title);

scribd_download_wrapper.appendChild(ext_title_wrapper);
scribd_download_wrapper.appendChild(download_button);


const footer = document.querySelector("footer");

if (footer?.parentElement?.firstChild) {
    footer.parentElement.firstChild.insertAdjacentElement(
        "afterend",
        scribd_download_wrapper
    );
}


const s = document.createElement("script");
s.src = chrome.runtime.getURL("src/content/inject.js");
s.onload = () => s.remove();
(document.head || document.documentElement).appendChild(s);


function getNormalizeTitleName() {
    const titleElement = document.querySelector("title");
    if (!titleElement) return "scribd_document";

    let mainPart = titleElement.text.split("|")[0].trim();

    return mainPart
        .toLowerCase()
        .replace(/[^\w\s-]/g, "")
        .replace(/[\s-]+/g, "_")
        .replace(/^_+|_+$/g, "");
}

let doc_page_url_data = null;


window.addEventListener("message", (event) => {
    if (event.source !== window) return;
    if (!event.data?.type) return;

    switch (event.data.type) {

        case "SCRIBD_PAGES_EVENT":
            if (!Array.isArray(event.data.payload) || !event.data.payload.length) {
                console.warn("Geçersiz payload");
                return;
            }

            stopPreparingAnimation();
            doc_page_url_data = event.data.payload;
            download_button.innerHTML = download_button_innerHTML;
            download_button.disabled = false;
            break;


        case "PDF_PROGRESS":
            if (typeof event.data.progress === "number") {
                download_button.textContent = `${event.data.progress}% Downloading`
            } else if (typeof event.data.progress === "string") {
                startSavingAnimation(event.data.progress);
            }

            download_button.disabled = true;
            break;


        case "PDF_DONE":
            stopPreparingAnimation();
            stopSavingAnimation();
            break;
    }
});

download_button.addEventListener("click", () => {

    if (!Array.isArray(doc_page_url_data) || !doc_page_url_data.length) {
        alert("There is no data to download.");
        return;
    }

    download_button.disabled = true;

    chrome.runtime.sendMessage({
        type: "GENERATE_PDF",
        images: doc_page_url_data,
        pdf_name: getNormalizeTitleName(),
    });
});
