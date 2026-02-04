# Oracle APEX REST API Guide

Yeh document aapko **Oracle APEX** mein **Sales Order** table kay liye **CRUD (Create, Read, Update, Delete)** API bananay ka tareeqa batata hai.

## 1. Database Table Create Karein
SQL Workshop > SQL Commands mein ja kar yeh script run karein:

```sql
CREATE TABLE SALES_ORDER (
    DOCNO NUMBER PRIMARY KEY,
    DOC_DATE DATE,
    PARTY VARCHAR2(100),
    QTY NUMBER,
    RATE NUMBER,
    DUE_DATE DATE
);
```

## 2. RESTful Service Module Banayein
1. **SQL Workshop > RESTful Services** mein jayen.
2. **Modules** > **Create Module** par click karein.
   - **Module Name**: `sales_api`
   - **Base Path**: `/sales/`
   - **Is Published**: Yes

## 3. Handlers Define Karein

### A. GET (Saray Records Lanay Kay Liye)
- **Template**: `orders/`
- **Method**: `GET`
- **Source Type**: Collection Query
- **Source**:
  ```sql
  SELECT DOCNO, DOC_DATE, PARTY, QTY, RATE, DUE_DATE 
  FROM SALES_ORDER
  ```

### B. POST (Naya Record Daalnay Kay Liye)
- **Template**: `orders/`
- **Method**: `POST`
- **Source Type**: PL/SQL
- **Source**:
  ```sql
  BEGIN
      INSERT INTO SALES_ORDER (DOCNO, DOC_DATE, PARTY, QTY, RATE, DUE_DATE)
      VALUES (:docno, TO_DATE(:doc_date, 'YYYY-MM-DD'), :party, :qty, :rate, TO_DATE(:due_date, 'YYYY-MM-DD'));
      
      :status := 201;
  EXCEPTION WHEN OTHERS THEN
      :status := 400;
  END;
  ```

### C. PUT (Record Update Karnay Kay Liye)
- **Template**: `orders/:id`
- **Method**: `PUT`
- **Source Type**: PL/SQL
- **Source**:
  ```sql
  BEGIN
      UPDATE SALES_ORDER
      SET DOC_DATE = TO_DATE(:doc_date, 'YYYY-MM-DD'),
          PARTY    = :party,
          QTY      = :qty,
          RATE     = :rate,
          DUE_DATE = TO_DATE(:due_date, 'YYYY-MM-DD')
      WHERE DOCNO = :id;
      :status := 200;
  END;
  ```

### D. DELETE (Record Delete Karnay Kay Liye)
- **Template**: `orders/:id`
- **Method**: `DELETE`
- **Source Type**: PL/SQL
- **Source**:
  ```sql
  BEGIN
      DELETE FROM SALES_ORDER WHERE DOCNO = :id;
      :status := 204;
  END;
  ```

## 4. Testing (JSON Payload)
API test kartay waqt **Body** mein yeh JSON format use karein:

```json
{
    "docno": 101,
    "doc_date": "2023-10-01",
    "party": "Ali Traders",
    "qty": 50,
    "rate": 1200,
    "due_date": "2023-11-01"
}
```
