package mySwing;

import java.awt.*;
import java.awt.event.*;
import javax.swing.*;

public class SimpleCalculator extends JFrame implements ActionListener, ItemListener {
    JTextField n1, n2, r;
    JButton result, clear;
    JMenuBar mb;
    JMenu menu;
    JMenuItem m1, m2;
    JLabel lbln1, lbln2, lblresult;
    JPanel p1, p2, p3;
    JComboBox<String> cb;
    private final GridBagLayout layout;
    private final GridBagConstraints constraints;
    private boolean withButton;

    public SimpleCalculator() {
        String[] op = {"add", "sub", "div", "mul"};
        withButton = true;
        layout = new GridBagLayout();
        setLayout(layout);
        constraints = new GridBagConstraints();
        lbln1 = new JLabel("Num1:");
        lbln2 = new JLabel("Num2:");
        lblresult = new JLabel("Result");
        n1 = new JTextField("", 15);
        n2 = new JTextField("", 15);
        r = new JTextField("", 15);
        r.setEditable(false);
        result = new JButton("Result");
        result.addActionListener(this);
        clear = new JButton("Clear");
        clear.addActionListener(this);

        mb = new JMenuBar();
        menu = new JMenu("Menu");
        m1 = new JMenuItem("With Button");
        m2 = new JMenuItem("Without Button");
        m1.addActionListener(this);
        m2.addActionListener(this);
        setJMenuBar(mb);
        mb.add(menu);
        menu.add(m1);
        menu.add(m2);

        cb = new JComboBox<String>(op);
        cb.addItemListener(this);

        constraints.weighty = 1;
        addComponent(lbln1, 0, 1, 1, 1);
        addComponent(n1, 0, 2, 1, 1);
        constraints.weighty = 1;
        addComponent(lbln2, 1, 1, 1, 1);
        addComponent(n2, 1, 2, 1, 1);

        constraints.weighty = 1;
        addComponent(lblresult, 2, 1, 1, 1);
        addComponent(r, 2, 2, 1, 1);

        constraints.weighty = 1;
        addComponent(cb, 3, 1, 1, 1);
        addComponent(result, 3, 2, 1, 1);
        addComponent(clear, 3, 3, 1, 1);

        setDefaultCloseOperation(EXIT_ON_CLOSE);
        setTitle("Simple Calculator");
        setSize(300, 300);
        setBackground(Color.PINK);
    }

    private void addComponent(Component component, int row, int column, int width, int height) {
        constraints.gridx = column;
        constraints.gridy = row;
        constraints.gridwidth = width;
        constraints.gridheight = height;
        layout.setConstraints(component, constraints);
        add(component);
    }

    public void actionPerformed(ActionEvent ae) {
        if (ae.getSource() == m1) {
            withButton = true;
            result.setVisible(true);
        } else if (ae.getSource() == m2) {
            withButton = false;
            result.setVisible(false);
        } else if (withButton && ae.getSource() == result) {
            performCalculation();
        } else if (ae.getSource() == clear) {
            n1.setText("");
            n2.setText("");
            r.setText("");
        }
    }

    private void performCalculation() {
        try {
            String selectedOperation = (String) cb.getSelectedItem();
            double num1 = Double.parseDouble(n1.getText());
            double num2 = Double.parseDouble(n2.getText());
            double result = 0;

            switch (selectedOperation) {
                case "add":
                    result = num1 + num2;
                    break;
                case "sub":
                    result = num1 - num2;
                    break;
                case "mul":
                    result = num1 * num2;
                    break;
                case "div":
                    if (num2 == 0) {
                        throw new ArithmeticException("Cannot divide by zero");
                    }
                    result = num1 / num2;
                    break;
                default:
                    throw new IllegalArgumentException("Invalid operation selected");
            }

            r.setText(Double.toString(result));
        } catch (NumberFormatException e) {
            JOptionPane.showMessageDialog(this, "Invalid input. Please enter valid numbers.", "Input Error", JOptionPane.ERROR_MESSAGE);
        } catch (ArithmeticException e) {
            JOptionPane.showMessageDialog(this, e.getMessage(), "Arithmetic Error", JOptionPane.ERROR_MESSAGE);
        } catch (IllegalArgumentException e) {
            JOptionPane.showMessageDialog(this, e.getMessage(), "Operation Error", JOptionPane.ERROR_MESSAGE);
        } catch (Exception e) {
            JOptionPane.showMessageDialog(this, "An unexpected error occurred: " + e.getMessage(), "Error", JOptionPane.ERROR_MESSAGE);
        }
    }

    public void itemStateChanged(ItemEvent e) {
        if (!withButton) {
            performCalculation();
        }
    }

    public static void main(String[] args) {
        SimpleCalculator trial = new SimpleCalculator();
        trial.setVisible(true);
    }
}
