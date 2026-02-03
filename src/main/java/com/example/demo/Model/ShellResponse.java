package com.example.demo.Model;


public class ShellResponse {

    private int exitCode;
    private String output;
    private String error;
    private String message;
    private String htmlContent;

    public ShellResponse() {
    }

    public ShellResponse(
            int exitCode,
            String output,
            String error,
            String message,
            String htmlContent
    ) {
        this.exitCode = exitCode;
        this.output = output;
        this.error = error;
        this.message = message;
        this.htmlContent = htmlContent;
    }

    public ShellResponse(Object o, String message) {
    }

    public int getExitCode() {
        return exitCode;
    }

    public void setExitCode(int exitCode) {
        this.exitCode = exitCode;
    }

    public String getOutput() {
        return output;
    }

    public void setOutput(String output) {
        this.output = output;
    }

    public String getError() {
        return error;
    }

    public void setError(String error) {
        this.error = error;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getHtmlContent() {
        return htmlContent;
    }

    public void setHtmlContent(String htmlContent) {
        this.htmlContent = htmlContent;
    }
}

