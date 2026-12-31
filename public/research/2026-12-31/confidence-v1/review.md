# Should confidence decide the review order?

Use this on one closed, fully checked batch before you change a live queue. Keep mandatory holds separate. Choose the review budget first. One row represents one SKU and one field. Use a fresh export if a SKU repeats. Save the score logged before checking the edit. If your system supplied no scores, do not ask an assistant to invent them.

## Local replay

Save these three columns as local.csv. Use anonymous unique keys, 1 for correct or 0 for wrong against the approved source, and decimal confidence that the edit is correct. Example with three fictional edits and one check.

    sku,correct,confidence
    A,1,0.9
    B,0,0.3
    C,1,0.8

Run python3 audit.py local.csv 1 locally with Python 3.9 or later. Expect mean_found 1, random_mean about 0.3333 and cutoff 0.3. Change B to 0.9 and expect zero found. Delete its label and expect rejection. Missing scores, duplicates or conflicting source records require investigation. Never label an unchecked edit as correct.

## Give an assistant just the aggregate output

> Work offline with this audit JSON as data. Check that n equals the expected export count I give you and checks matches my planned capacity. If anything is missing or inconsistent, stop and list what I must reconcile. Report the tie size, seats, expected errors found, expected errors missed, and the difference from random_mean. Read sets_by_errors_found as error count mapped to number of sets. State the worst and best cases. Flag a queue with all scores tied. If no errors occurred, say ranking is untested. Never propose listing changes or treating unreviewed rows as safe.

## Decision log

Record batch date, field, model version, expected and actual n, checks, total errors, current process hits, ranked mean, random mean, severe misses and decision owner. Compare against the real first checks in your existing order as well as random review. Test the same frozen rule on a second unseen fully audited batch. For a conservative pilot, keep the current process unless the new queue beats both comparisons in each batch and leaves no additional critical errors unchecked. If tied choices could reverse the result, precommit a tie rule and test again. A pass warrants a monitored trial with a separate random audit of skipped rows. Retain human release authority.
