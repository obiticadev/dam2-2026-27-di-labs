using System.Globalization;

namespace Calculadora
{
    public partial class MainPage : ContentPage
    {
        #region Private Fields
        private double memory = 0;
        private double currentValue = 0;
        private double previousValue = 0;
        private string currentOperator = null;
        private bool isNewEntry = true;
        private bool hasDecimalPoint = false;
        private bool justCalculated = false;
        private string currentExpression = "";
        private string currentNumber = "";
        private const int MAX_DIGITS = 15;
        #endregion

        public MainPage()
        {
            InitializeComponent();
            UpdateMemoryDisplay();
            ResetCalculator();
        }

        #region Number Input
        private void OnNumberClicked(object sender, EventArgs e)
        {
            try
            {
                if (sender is not Button button) return;
                string digit = button.Text;

                if (justCalculated)
                {
                    ResetCalculator();
                    justCalculated = false;
                }

                if (digit == ".")
                {
                    HandleDecimalPoint();
                    return;
                }

                HandleNumberInput(digit);
            }
            catch (Exception)
            {
                ShowError("Error en entrada de número");
            }
        }

        private void HandleDecimalPoint()
        {
            if (hasDecimalPoint) return;

            if (isNewEntry || string.IsNullOrEmpty(currentNumber))
            {
                currentNumber = "0.";
                isNewEntry = false;
            }
            else
            {
                currentNumber += ".";
            }
            hasDecimalPoint = true;
            UpdateDisplayExpression();
        }

        private void HandleNumberInput(string digit)
        {
            if (currentNumber.Replace(".", "").Replace("-", "").Length >= MAX_DIGITS)
                return;

            if (isNewEntry || string.IsNullOrEmpty(currentNumber) || currentNumber == "0")
            {
                currentNumber = digit;
                isNewEntry = false;
                hasDecimalPoint = false;
            }
            else
            {
                currentNumber += digit;
            }

            UpdateDisplayExpression();
        }
        #endregion

        #region Operators
        private void OnOperatorClicked(object sender, EventArgs e)
        {
            try
            {
                if (sender is not Button button) return;
                string newOperator = button.Text;

                string internalOperator = ConvertDisplayOperatorToInternal(newOperator);

                if (!isNewEntry && !string.IsNullOrEmpty(currentNumber))
                {
                    currentValue = ParseCurrentNumber();

                    if (currentOperator != null)
                    {
                        previousValue = Calculate(previousValue, currentValue, currentOperator);
                        currentExpression = $"{FormatNumber(previousValue)} {newOperator} ";
                        currentNumber = "";
                    }
                    else
                    {
                        previousValue = currentValue;
                        currentExpression = $"{currentNumber} {newOperator} ";
                        currentNumber = "";
                    }
                }
                else if (justCalculated)
                {
                    previousValue = ParseCurrentNumber();
                    currentExpression = $"{FormatNumber(previousValue)} {newOperator} ";
                    currentNumber = "";
                }
                else if (currentOperator != null)
                {
                    currentExpression = $"{FormatNumber(previousValue)} {newOperator} ";
                }

                currentOperator = internalOperator;
                isNewEntry = true;
                hasDecimalPoint = false;
                justCalculated = false;

                display.Text = currentExpression;
            }
            catch (DivideByZeroException)
            {
                ShowError("No se puede dividir por cero");
            }
            catch (Exception)
            {
                ShowError("Error en operador");
            }
        }

        private string ConvertDisplayOperatorToInternal(string displayOp)
        {
            return displayOp switch
            {
                "÷" => "/",
                "×" => "*",
                _ => displayOp
            };
        }
        #endregion

        #region Calculation
        private void OnEqualClicked(object sender, EventArgs e)
        {
            try
            {
                if (currentOperator == null || string.IsNullOrEmpty(currentNumber)) return;

                currentValue = ParseCurrentNumber();
                double result = Calculate(previousValue, currentValue, currentOperator);

                string fullExpression = $"{currentExpression}{currentNumber} = {FormatNumber(result)}";
                display.Text = fullExpression;

                previousValue = result;
                currentOperator = null;
                currentExpression = "";
                currentNumber = FormatNumber(result);
                isNewEntry = true;
                hasDecimalPoint = currentNumber.Contains('.');
                justCalculated = true;
            }
            catch (DivideByZeroException)
            {
                ShowError("No se puede dividir por cero");
            }
            catch (Exception)
            {
                ShowError("Error en cálculo");
            }
        }

        private double Calculate(double left, double right, string op)
        {
            return op switch
            {
                "+" => left + right,
                "-" => left - right,
                "*" => left * right,
                "/" => right == 0 ? throw new DivideByZeroException() : left / right,
                _ => throw new InvalidOperationException($"Operador no válido: {op}")
            };
        }
        #endregion

        #region Clear Operations
        private void OnClearClicked(object sender, EventArgs e)
        {
            ResetCalculator();
        }

        private void ResetCalculator()
        {
            display.Text = "0";
            previousValue = 0;
            currentValue = 0;
            currentOperator = null;
            isNewEntry = true;
            hasDecimalPoint = false;
            justCalculated = false;
            currentExpression = "";
            currentNumber = "";
        }
        #endregion

        #region Memory Operations
        private void OnMemoryClearClicked(object sender, EventArgs e)
        {
            try
            {
                memory = 0;
                UpdateMemoryDisplay();
            }
            catch (Exception)
            {
                ShowError("Error al limpiar memoria");
            }
        }

        private void OnMemoryAddClicked(object sender, EventArgs e)
        {
            try
            {
                double value = GetCurrentDisplayValue();
                memory += value;
                UpdateMemoryDisplay();
            }
            catch (Exception)
            {
                ShowError("Error al sumar a memoria");
            }
        }

        private void OnMemorySubtractClicked(object sender, EventArgs e)
        {
            try
            {
                double value = GetCurrentDisplayValue();
                memory -= value;
                UpdateMemoryDisplay();
            }
            catch (Exception)
            {
                ShowError("Error al restar de memoria");
            }
        }

        private void OnMemoryRecallClicked(object sender, EventArgs e)
        {
            try
            {
                if (justCalculated)
                {
                    ResetCalculator();
                    justCalculated = false;
                }

                currentNumber = FormatNumber(memory);
                isNewEntry = false;
                hasDecimalPoint = currentNumber.Contains('.');
                UpdateDisplayExpression();
            }
            catch (Exception)
            {
                ShowError("Error al recuperar memoria");
            }
        }

        private void UpdateMemoryDisplay()
        {
            string formattedMemory = FormatNumber(memory);
            memoryDisplay.Text = $"Memory: {formattedMemory}";
            memoryIndicator.Text = $"M: {formattedMemory}";
        }
        #endregion

        #region Helper Methods
        private void UpdateDisplayExpression()
        {
            if (string.IsNullOrEmpty(currentExpression) && string.IsNullOrEmpty(currentNumber))
            {
                display.Text = "0";
            }
            else
            {
                display.Text = currentExpression + currentNumber;
            }
        }

        private double ParseCurrentNumber()
        {
            try
            {
                return string.IsNullOrEmpty(currentNumber) ? 0 : double.Parse(currentNumber, CultureInfo.InvariantCulture);
            }
            catch
            {
                return 0;
            }
        }

        private double GetCurrentDisplayValue()
        {
            if (justCalculated)
            {
                return previousValue;
            }
            if (!string.IsNullOrEmpty(currentNumber))
            {
                return ParseCurrentNumber();
            }
            return 0;
        }

        private string FormatNumber(double number)
        {
            try
            {
                if (double.IsNaN(number) || double.IsInfinity(number))
                    return "Error";

                if (Math.Abs(number) < 1e15 && Math.Abs(number - Math.Round(number)) < 1e-10)
                {
                    return Math.Round(number).ToString("0", CultureInfo.InvariantCulture);
                }

                if (Math.Abs(number) < 1e10)
                {
                    string formatted = number.ToString("0.##########", CultureInfo.InvariantCulture);
                    return formatted.Length > MAX_DIGITS ? number.ToString("E2", CultureInfo.InvariantCulture) : formatted;
                }

                return number.ToString("E2", CultureInfo.InvariantCulture);
            }
            catch
            {
                return "0";
            }
        }

        private void ShowError(string message)
        {
            ResetCalculator();
            display.Text = "Error";
        }
        #endregion
    }
}