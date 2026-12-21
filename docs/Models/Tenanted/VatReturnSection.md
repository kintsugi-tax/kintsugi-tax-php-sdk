# VatReturnSection

A group of boxes on the VAT return form.


## Fields

| Field                                                                                           | Type                                                                                            | Required                                                                                        | Description                                                                                     |
| ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `sectionLabel`                                                                                  | *string*                                                                                        | :heavy_check_mark:                                                                              | Label of the section.                                                                           |
| `boxes`                                                                                         | array<[\KintsugiTax\SDK\Models\Tenanted\VatReturnBox](../../Models/tenanted/VatReturnBox.md)>   | :heavy_check_mark:                                                                              | Boxes in this section.                                                                          |
| `note`                                                                                          | *?string*                                                                                       | :heavy_minus_sign:                                                                              | Instruction for filing this section in the government portal. Null when the section needs none. |