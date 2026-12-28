# Relational views

Use a read-only list to see how many units of each product each customer ordered.

## Set up access

The feature is off by default. A system administrator enables **Relational views** in [Feature Management](/feature), chooses everyone or selected role groups and saves. Selecting groups but leaving the selection empty limits access to system administrators. Open [Custom views](/view) for Customers and choose **Relational views**.

You need permission to read data and configure views on each table. System tables, encrypted fields, files, images and rich text are unavailable.

## Total quantities by customer and product

1. Click the customer name. Keep the initial ID to distinguish customers with identical names, or remove it with ×.
2. Follow the links below the cards from Customers to Orders, Order lines and Products. Click the product name and the quantity on the order line.
3. Choose **Matching rows only** between cards and **Total** for quantity. Rows with the same values in the other displayed fields are grouped together.
4. Use **Filter** for the order date and **Filter totals** for totals of at least 10. On the first list, use **Sort** to put the largest totals first and click **Run**.

## Match rows

Without a predefined relationship, use **Add table** and drag one field onto another or use **Add matching fields**. All field pairs must match. The left side is the result so far and the right side is the new table.

- **Matching rows only**
- **Keep all rows on the left**
- **Keep all rows on the right**
- **Keep all rows on both sides**
- **All combinations**

Keeping the left side retains orders without shipments. To count only shipments, use **Rows with a value** on the shipment ID. **Number of rows** includes unmatched orders. Several shipments repeat the order amount, so check before adding it up. All combinations pair every row regardless of the fields. Ten orders and twenty shipments produce 200 rows.

## Combine and save

**Add list** copies the current list. Use the same number and order of columns in each list. Headings come from the first list. Choose **Remove duplicate rows** or **Keep duplicate rows**. Enter a name and click **Save personal view**. Only the settings are saved. Each run uses only the records you can currently see, including for totals.
