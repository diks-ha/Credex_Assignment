# Metrics

The North Star metric is **qualified annual savings discovered**. It is better than DAU or raw traffic because this is not a daily-use consumer app. A founder may only audit spend quarterly, but if the audit finds $6,000 in credible annual savings, the product created real value and a strong reason to talk to Credex.

Three input metrics drive the North Star. First, completed audits: without completion, no value is created. Second, average number of tools entered per audit: shallow audits produce weaker savings and weaker trust. Third, percentage of audits with at least one recommendation above $1,000 annual savings: this shows whether the product is reaching teams with meaningful pain.

I would instrument visitor to audit start, audit start to completion, completed audit to confirmed email, confirmed email to public share open, and completed audit to consultation click. I would also track AI fallback rate, average monthly spend entered, annual savings discovered, top recommendation type, and share URL opens. These events should be enough for the first 30 days without building a heavy analytics layer.

A pivot decision triggers if 200 completed audits produce less than 3% consultation intent or if fewer than 15% of audits find at least $1,000 in annual savings. That would mean either the target audience is too small-spend, the recommendations are not trusted, or the product should shift from manual audit to invoice import or finance-workflow integration.
