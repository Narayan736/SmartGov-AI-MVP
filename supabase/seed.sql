-- seed_schemes.sql
INSERT INTO public.schemes (id, title, description, eligibility_criteria, benefit_value, required_documents)
VALUES
  (
    '00000000-0000-0000-0000-000000000001',
    'PM-Kisan Samman Nidhi',
    'Provides income support to all landholding farmers'' families in the country.',
    '{"max_farm_size_acres": 5, "farming_type_includes": []}'::jsonb,
    6000.00,
    ARRAY['Aadhar Card', 'Land Record', 'Bank Account Details']
  ),
  (
    '00000000-0000-0000-0000-000000000002',
    'Solar Pump Subsidy (KUSUM)',
    'Subsidy for setting up standalone solar pumps for irrigation.',
    '{"min_farm_size_acres": 1, "farming_type_includes": ["Cash Crop", "Vegetables"]}'::jsonb,
    85000.00,
    ARRAY['Aadhar Card', 'Land Record', 'Quotation for Solar Pump']
  ),
  (
    '00000000-0000-0000-0000-000000000003',
    'Paramparagat Krishi Vikas Yojana (PKVY)',
    'Financial assistance for organic farming adoption.',
    '{"farming_type_includes": ["Organic"]}'::jsonb,
    50000.00,
    ARRAY['Aadhar Card', 'Soil Health Card', 'Organic Certification Declaration']
  ),
  (
    '00000000-0000-0000-0000-000000000004',
    'Micro-Irrigation Grant (PMKSY)',
    'Grant for drip and sprinkler irrigation systems.',
    '{"min_farm_size_acres": 0.5}'::jsonb,
    45000.00,
    ARRAY['Aadhar Card', 'Land Record', 'Quotation from Approved Vendor']
  ),
  (
    '00000000-0000-0000-0000-000000000005',
    'National Agriculture Market (e-NAM)',
    'Pan-India electronic trading portal to get better prices for produce.',
    '{}'::jsonb,
    0.00,
    ARRAY['Aadhar Card', 'Bank Account Details']
  )
ON CONFLICT (id) DO NOTHING;
