const pool = require("../config/db");

exports.upsertProfile = async (req, res) => {
  try {
    const { 
      company_name, about_us, logo_url, banner_url, location, website, vision, 
      founded_date, org_type, industry, team_size, facebook_url, twitter_url, 
      linkedin_url, instagram_url, contact_email, contact_phone 
    } = req.body;
    
    const user_id = req.user.id;

    const check = await pool.query("SELECT * FROM company_profile WHERE user_id = $1", [user_id]);

    if (check.rows.length === 0) {
      await pool.query(
        `INSERT INTO company_profile (user_id, company_name, about_us, logo_url, banner_url, location, website, vision, founded_date, org_type, industry, team_size, facebook_url, twitter_url, linkedin_url, instagram_url, contact_email, contact_phone)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18)`,
        [user_id, company_name, about_us, logo_url, banner_url, location, website, vision, founded_date, org_type, industry, team_size, facebook_url, twitter_url, linkedin_url, instagram_url, contact_email, contact_phone]
      );
    } else {
      await pool.query(
        `UPDATE company_profile SET company_name=$2, about_us=$3, logo_url=$4, banner_url=$5, location=$6, website=$7, vision=$8, founded_date=$9, org_type=$10, industry=$11, team_size=$12, facebook_url=$13, twitter_url=$14, linkedin_url=$15, instagram_url=$16, contact_email=$17, contact_phone=$18 WHERE user_id=$1`,
        [user_id, company_name, about_us, logo_url, banner_url, location, website, vision, founded_date, org_type, industry, team_size, facebook_url, twitter_url, linkedin_url, instagram_url, contact_email, contact_phone]
      );
    }
    res.json({ success: true, message: "Profile saved!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM company_profile WHERE user_id = $1", [req.user.id]);
    res.json({ success: true, profile: result.rows[0] || {} });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server Error" });
  }
};