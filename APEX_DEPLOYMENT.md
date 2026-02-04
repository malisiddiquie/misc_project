# React Component ko Oracle APEX me Deploy karne ka Tarika

Yeh guide aapko batayegi ke build kiye gaye React component ko Oracle APEX application me kaise upload aur istemal karna hai.

**Zaroori Cheezein (Prerequisites):**

1.  Aapke React app ka `dist` folder jo `npm run build` ke baad banta hai.
2.  Aapke Oracle APEX workspace ka access.
3.  Ek APEX application jisme aap yeh component add karna chahte hain.

---

### Step 1: Build Files ko Samjhen

Jab aap `npm run build` command chalate hain, to project ke root me ek `dist` folder ban jata hai. Is folder ke andar `assets` naam ka ek aur folder hota hai, jisme aapke app ki compiled JavaScript aur CSS files hoti hain.

Is build ke mutabiq, aapki files yeh hain (naam har build ke baad badal sakte hain):
-   **CSS File:** `index-Bh-d_kmn.css`
-   **JavaScript File:** `index-BT5GsjMJ.js`

---

### Step 2: Files ko APEX Static Application Files me Upload Karein

1.  Apne APEX workspace me login karein aur **App Builder** me jayen.
2.  Apni application chunein jisme component add karna hai.
3.  **Shared Components** par click karein.
4.  "Files" section ke tehat, **Static Application Files** par click karein.
5.  **Upload File** button par click karein.
6.  Apne computer ke `dist/assets` folder me se **JavaScript file** (`index-BT5GsjMJ.js`) ko upload karein.
7.  Yahi process dobara karein aur `dist/assets` folder me se **CSS file** (`index-Bh-d_kmn.css`) ko upload karein.

Ab aapki JS aur CSS files APEX application ka hissa ban gayi hain.

---

### Step 3: APEX Page me Region Banayein

1.  Apni application ke uss page par jayen jahan aap component dikhana chahte hain.
2.  Page Designer me, ek naya region banayein. Region ka type **Static Content** rakhein.
3.  Is region ke "Source" section ke "Text" field me neeche di gayi HTML code daalein. Yeh `div` aapke React app ke liye container ka kaam karega.

    ```html
    <div id="root"></div>
    ```

---

### Step 4: Page me CSS aur JavaScript Files ko Link Karein

Ab humein APEX ko batana hai ke is page ke liye woh upload ki hui CSS aur JS files ko kahan se load kare.

1.  Page Designer me, baayein (left) taraf se page ke root node ko select karein (e.g., "Page 1: Home").
2.  Daayein (right) taraf "Properties" panel me, neeche scroll karein.
3.  **CSS** section me jayen aur **File URLs** field me apni CSS file ka reference neeche diye gaye format me daalein:

    ```
    #APP_FILES#assets/index-Bh-d_kmn.css
    ```

4.  **JavaScript** section me jayen aur **File URLs** field me apni JavaScript file ka reference neeche diye gaye format me daalein. Iske options (Attributes) me `defer` ko On zaroor karein.

    ```
    #APP_FILES#assets/index-BT5GsjMJ.js
    ```
    
---

### Step 5: Check Karein

Apne page ko save karein aur run karein. Agar sab kuch sahi se configure hua hai, to aapka React Stock Ledger component uss region me load ho jayega aur APEX API se data fetch karke dikhayega.

**Ahem Note:** Jab bhi aap apne React app me changes karke usko dobara `npm run build` karenge, to JS aur CSS files ke naam badal sakte hain. Aisi soorat me, aapko Step 2 aur Step 4 ko naye file naamo ke saath dohrana hoga.
