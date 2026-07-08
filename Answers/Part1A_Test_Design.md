# Part 1A – Test Design

## Objective

Validate that the Hotel Recommendation System recommends the top 10 hotels that are:

- Cheaper than the selected hotel
- Better in overall quality
- Within 5 km of the selected hotel
- Available (not sold out)

---

# Test Scenarios

| ID | Title | Preconditions / Data Setup | Steps | Expected Result |
|----|-------|----------------------------|-------|-----------------|
| TS01 | Verify a cheaper hotel is recommended | Candidate hotel price is lower than selected hotel price. Candidate satisfies all other recommendation rules. | 1. Select a hotel.<br>2. View recommendations. | Candidate hotel is displayed in the recommendation list. |
| TS02 *(Boundary)* | Verify a hotel with the same total price is not recommended | Candidate total price equals selected hotel price. | 1. Select a hotel.<br>2. View recommendations. | Candidate hotel is not displayed because the price is not lower. |
| TS03 *(Negative)* | Verify a hotel with a higher total price is not recommended | Candidate total price is greater than selected hotel price. | 1. Select a hotel.<br>2. View recommendations. | Candidate hotel is excluded from recommendations. |
| TS04 | Verify a hotel with a higher overall score is recommended | Candidate score is higher than the selected hotel's score. | 1. Select a hotel.<br>2. View recommendations. | Candidate hotel is displayed. |
| TS05 *(Boundary)* | Verify a hotel with the same overall score is not recommended | Candidate score equals selected hotel score. | 1. Select a hotel.<br>2. View recommendations. | Candidate hotel is excluded because its score is not greater. |
| TS06 *(Negative)* | Verify a hotel with a lower overall score is not recommended | Candidate score is lower than selected hotel score. | 1. Select a hotel.<br>2. View recommendations. | Candidate hotel is excluded. |
| TS07 | Verify a hotel within 5 km is recommended | Candidate distance is less than 5 km. | 1. Select a hotel.<br>2. View recommendations. | Candidate hotel is displayed. |
| TS08 *(Boundary)* | Verify a hotel exactly 5 km away is recommended | Candidate distance is exactly 5 km. | 1. Select a hotel.<br>2. View recommendations. | Candidate hotel is displayed. |
| TS09 *(Boundary / Negative)* | Verify a hotel beyond 5 km is not recommended | Candidate distance is 5.01 km. | 1. Select a hotel.<br>2. View recommendations. | Candidate hotel is excluded. |
| TS10 *(Negative)* | Verify a sold-out hotel is excluded | Candidate inventory is 0. | 1. Select a hotel.<br>2. View recommendations. | Sold-out hotel is not displayed. |
| TS11 *(Boundary)* | Verify a hotel with one room available is recommended | Candidate inventory is 1. | 1. Select a hotel.<br>2. View recommendations. | Hotel is displayed because inventory is available. |
| TS12 *(Negative)* | Verify an inactive hotel is excluded | Candidate hotel status is Inactive. | 1. Select a hotel.<br>2. View recommendations. | Inactive hotel is not displayed. |
| TS13 *(Ranking)* | Verify hotels are ranked by highest Score Delta | Multiple eligible hotels have different Score Delta values. | 1. View recommendation list. | Hotels are sorted by highest Score Delta first. |
| TS14 *(Ranking)* | Verify total price is used as the first tie-breaker | Two hotels have the same Score Delta. | 1. View recommendation list. | Hotel with the lower total price appears first. |
| TS15 *(Ranking)* | Verify distance is used as the second tie-breaker | Two hotels have the same Score Delta and price. | 1. View recommendation list. | Hotel with the shorter distance appears first. |
| TS16 *(Ranking)* | Verify review count is used as the final tie-breaker | Two hotels have the same Score Delta, price and distance. | 1. View recommendation list. | Hotel with the higher review count appears first. |
| TS17 *(Data Validation)* | Verify total price calculation | Nightly price and stay duration are known. | 1. View hotel pricing. | Total price equals nightly price × number of nights. |
| TS18 *(Data Validation)* | Verify currency consistency | Hotels are returned in different currencies. | 1. View recommendations. | Prices are displayed in the correct currency or converted consistently. |
| TS19 *(Data Validation)* | Verify handling of missing amenities | Candidate hotel has missing amenity data. | 1. View recommendations. | System handles missing data correctly without errors. |
| TS20 *(Data Validation)* | Verify stale inventory handling | Hotel becomes sold out after recommendations are generated. | 1. Refresh recommendations. | Hotel is removed or inventory information is updated correctly. |

---

# Clarifying Questions

1. If two candidate hotels are tied on all four ranking criteria (Score Delta, Total Price, Distance, and Review Count), what is the final tie-breaker?

2. Are all hotel prices guaranteed to be in a single currency before reaching the recommendation engine, or should the system detect and convert different currencies?

3. How should a hotel with a missing or null review score be handled? Should it be assigned a default value, excluded, or handled differently?

4. What is the acceptable staleness threshold for cached price and inventory data before it must be refreshed or the hotel excluded?

5. Does "within 5 km" include hotels located exactly 5.0 km away, or must the distance be strictly less than 5 km?

6. If a hotel belongs to the same locality but its calculated distance is greater than 5 km, which rule should take precedence?

7. How is `amenity_match_percent` calculated? Is it based on a simple percentage of matching amenities or a weighted calculation using mandatory and optional amenities?

8. How should duplicate hotel listings from multiple data sources be identified and merged? What is the unique identifier used for deduplication?