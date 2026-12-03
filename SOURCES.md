# Sources

| Data or reference | Where it came from | License / use |
| --- | --- | --- |
| `raw-data/spacex_raw_part1.csv` | Local file supplied by the student, derived from the SpaceX REST API historical launch data: https://github.com/r-spacex/SpaceX-API | API project is MIT licensed; this project uses the locally supplied extract only. |
| `raw-data/spacex_clean_part2.csv` | Local file supplied by the student. It contains the same 90 missions as Part 1 plus the cleaned `Class` landing-outcome label. | Same locally supplied extract; no additional external data was downloaded. |
| Falcon 9 payload-capacity references | SpaceX Falcon 9 User's Guide: https://www.spacex.com/media/falcon_users_guide_042020.pdf | SpaceX publication. Used only for broad orbit-family reference capacities (22,800 kg for LEO-like and 8,300 kg for GTO-like regimes) to normalize observed payload mass. |

## Preparation and filtering rules

- The two supplied CSV headers were inspected before use. `spacex_clean_part2.csv` supplies the `Class` label; Part 1 verifies that each included `PayloadMass` was present and not `NaN`.
- All 90 rows passed that filter. Records are sorted by `FlightNumber`.
- `payload_ratio` is observed `PayloadMass` divided by the documented broad orbit-family capacity reference above, capped at 1. It is a comparison normalization, not a measured per-mission maximum capacity.
- `landing_target` is parsed from `Outcome`; `None None` becomes `Expendable`. CRS-7 on 2015-06-28 is the sole assigned orbital-insertion failure, as specified by the student.
- The supplied data has no upper-air weather or sea-state observations, so none are added or inferred.
