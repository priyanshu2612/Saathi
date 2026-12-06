-- Every seeker gets a friendly username: an Indian first name plus 3 digits
-- (e.g. Aarav482), replacing the old "Seeker1234" style. Applies to existing
-- accounts; new sign-ups get the same style from seeker_auth.

do $$
declare
  names text[] := array['Aarav','Vivaan','Aditya','Arjun','Rohan','Kabir','Ishaan','Karan','Rahul','Nikhil','Siddharth','Varun','Yash','Dev','Harsh','Manav','Tushar','Ayaan','Reyansh','Krish','Dhruv','Rishi','Aman','Ankit','Deepak','Gaurav','Sahil','Vikram','Akash','Pranav','Kunal','Mohit','Rajat','Sumit','Naveen','Abhishek','Tejas','Lakshya','Ritika','Shreya','Naina','Pallavi','Sakshi','Nisha','Komal','Anjali','Bhavna','Kriti','Muskan','Palak','Radhika','Swati','Trisha','Vani','Zoya','Ira','Anvi','Myra'];
  acct record;
  candidate text;
begin
  for acct in select user_id from seeker_accounts order by created_at loop
    loop
      candidate := names[1 + floor(random() * array_length(names, 1))::int]
                   || (100 + floor(random() * 900))::int::text;
      exit when not exists (select 1 from seeker_accounts where username = candidate);
    end loop;
    update seeker_accounts set username = candidate where user_id = acct.user_id;
    update profiles set display_name = candidate where id = acct.user_id and role = 'seeker';
  end loop;
end;
$$;
