package com.example.demo.service;

import java.io.IOException;
import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.model.Grade;
import com.example.demo.model.Student;
import com.lowagie.text.Document;
import com.lowagie.text.Element;
import com.lowagie.text.Paragraph;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;

import jakarta.servlet.http.HttpServletResponse;

@Service
public class PdfService {

    // To provide details of the structure and content of a student's report card in PDF format when it is created
    public void studentReport(HttpServletResponse response, Student student, List<Grade> grades, Double average) throws IOException {
        Document document = new Document();
        PdfWriter.getInstance(document, response.getOutputStream());

        document.open();

        Paragraph title = new Paragraph("Bulletin de notes");
        title.setAlignment(Element.ALIGN_CENTER);
        document.add(title);

        document.add(new Paragraph(" "));
        document.add(new Paragraph("Vos informations : "));
        document.add(new Paragraph(" "));

        PdfPTable studentTable = new PdfPTable(2);
        studentTable.setWidthPercentage(100);

        studentTable.addCell("Nom");
        studentTable.addCell(student.getLast_name());

        studentTable.addCell("Prénom");
        studentTable.addCell(student.getFirst_name());

        studentTable.addCell("Age");
        studentTable.addCell(Integer.toString(student.getAge()));

        studentTable.addCell("Email");
        studentTable.addCell(student.getEmail());
        document.add(studentTable);

        document.add(new Paragraph(" "));

        if(!grades.isEmpty()) {
            document.add(new Paragraph("Vos notes : "));
            document.add(new Paragraph(" "));


            PdfPTable gradeTable = new PdfPTable(2);
            gradeTable.setWidthPercentage(100);

            gradeTable.addCell("Matière");
            gradeTable.addCell("Note");

            for(Grade grade : grades) {
                gradeTable.addCell(grade.getSubject());
                gradeTable.addCell(Float.toString(grade.getValue()));
            }
            document.add(gradeTable);

            document.add(new Paragraph(" "));
            document.add(new Paragraph("Moyenne générale : " + average + " / 20"));
        } else {
            document.add(new Paragraph("Aucune note disponible pour le moment"));
        }

        

        
        document.close();
    }
}
