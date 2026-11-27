# AI4I 2020 Predictive Maintenance Dataset

`ai4i2020.csv` is the original CSV distributed by the UCI Machine Learning Repository. The 10,000 ordered observations describe a synthetic industrial process. The UCI citation is *AI4I 2020 Predictive Maintenance Dataset* (2020), DOI `10.24432/C5HS5C`. UCI identifies S. Matzka’s *Explainable Artificial Intelligence for Predictive Maintenance Applications* as the introductory paper. [Dataset record](https://archive.ics.uci.edu/dataset/601/ai4i+2020+predictive+maintenance+dataset) · [DOI](https://doi.org/10.24432/C5HS5C)

The dataset is distributed under Creative Commons Attribution 4.0 International. The CSV is included byte-for-byte from the UCI archive, including its UTF-8 byte-order mark. [License](https://creativecommons.org/licenses/by/4.0/) · [Original archive](https://archive.ics.uci.edu/static/public/601/ai4i+2020+predictive+maintenance+dataset.zip)

| File property | Value |
|---|---|
| Size | 522,048 bytes |
| SHA-256 | `dc6630cd9b1f0f853922fad78a1b6436570d3f1ec863f1dd5c4340ac56bc8a8e` |
| Table | 10,000 records, 14 columns, 339 positive `Machine failure` labels |
| Inputs | Product type (L/M/H), air and process temperatures (kelvin), rotational speed (rpm), torque (N·m), tool wear (minutes) |

`UDI` gives the original row order. `Product ID` is a serial identifier. The five failure-mode columns are outcome annotations. For recorded-data replay, `Machine failure` supplies the ground truth. The raw file has 27 rows where this target differs from the logical OR of the five mode columns.
