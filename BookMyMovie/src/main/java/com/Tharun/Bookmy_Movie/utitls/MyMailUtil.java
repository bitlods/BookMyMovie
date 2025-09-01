package com.Tharun.Bookmy_Movie.utitls;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

@Service
public class MyMailUtil {

	@Autowired
	private JavaMailSender mailSender;

	public void sendUserCredentials(String toEmail, String Subject,String Username, String password)
			throws MessagingException {
		String html = getHtmlTemplate(toEmail,Username, password);

		MimeMessage message = mailSender.createMimeMessage();
		MimeMessageHelper helper = new MimeMessageHelper(message, true);

		helper.setTo(toEmail);
		helper.setSubject(Subject);
		helper.setText(html, true);

		mailSender.send(message);
	}

	private String getHtmlTemplate(String toEmail,String Username, String password) {
		    String htmlContent = "<!DOCTYPE html>"
					    + "<html><body style='font-family: Arial, sans-serif; background-color: #f9f9f9; padding: 20px;'>"
					    + "<div style='max-width: 600px; margin: auto; background-color: #fff; padding: 20px; border-radius: 8px;'>"

					    + "<div style='text-align: center;'>"
					    + "<img src='https://raw.githubusercontent.com/bitlods/Todo/4e1e14a526331cc6f3ca659176bc15c3dad46372/Logo.png' alt='BookMyMovie Logo' style='max-width: 200px; margin-bottom: 20px;' />"
					    + "<h2 style='color: #2c3e50;'>Your Credentials</h2>"
					    + "</div>"

					    + "<p>Dear <strong>" + Username + "</strong>,</p>"
					    + "<p>We are delighted to confirm that you are now part of the <strong>BookMyMovie</strong> family.</p>"

					    + "<h3>Please find your login credentials below:</h3>"
					    + "<div style='background: #e8f0fe; padding: 20px; border-radius: 6px; margin-top: 20px;'>"
					    + "<p style='font-size: 16px; line-height: 1.5;'><span style='font-weight: bold; color: #0a58ca;'>Username:</span> " + toEmail + "</p>"
					    + "<p style='font-size: 16px; line-height: 1.5;'><span style='font-weight: bold; color: #0a58ca;'>Password:</span> " + password + "</p>"
					    + "</div>"

					    + "<p style='margin-top: 20px;'>Please make sure to change your password after your first login and do not share it with anyone.</p>"
					    + "<p style='color: #555;'>Use your credentials to access features like seat booking, movie browsing, account settings, and more.</p>"

					    + "<hr style='margin: 30px 0;'>"
					    + "<p>If you need any assistance, contact our helpdesk at <strong>+91-9876543210</strong> or reply to this email.</p>"
					    + "<p>We look forward to seeing you at <strong>BookMyMovie</strong>!</p>"

					    + "<p style='margin-top: 30px;'>Warm regards,<br><strong>BookMyMovie Team</strong><br>"
					    + "Email: <a href='mailto:support@bookmymovie.com'>support@bookmymovie.com</a><br>"
					    + "Website: <a href='https://www.bookmymovie.com'>www.bookmymovie.com</a></p>"

					    + "</div>"

					    + "<div class='footer' style='padding: 15px; text-align: center; font-size: 12px; color: #777;'>"
					    + "&copy; 2025 BookMyMovie. All rights reserved."
					    + "</div>"

					    + "</body></html>";
				
				       return htmlContent;
	}
	
	
}
